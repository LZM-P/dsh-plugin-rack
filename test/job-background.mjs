// A started update must survive the panel that started it going away.
//
// This drives the real host half over http, on a throwaway DSH_HOME, with a
// stub pluginManager: it opens POST /updates, kills the socket on purpose (that
// is what closing the panel does to the fetch), and then checks that
//   - GET /job reports the run as still running right afterwards,
//   - the run reaches a terminal state on its own,
//   - job.json on disk carries that result for the next panel visit.
//
// Run with: node test/job-background.mjs
import { createServer } from 'node:http'
import { request as request_http } from 'node:http'
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const home = mkdtempSync(join(tmpdir(), 'rack-job-'))
process.env.DSH_HOME = home

const profile = join(home, 'profiles', 'test')
mkdirSync(profile, { recursive: true })
// One exact-pinned dependency: the only kind an update is allowed to touch.
writeFileSync(
  join(profile, 'package.json'),
  JSON.stringify({ name: 'profile', dependencies: { 'rack-job-probe': '0.0.1' } }, null, 2),
)

const pluginManager = {
  async registries() {
    // Point at a closed local port: the registry lookup fails fast and the run
    // terminates without ever touching pnpm or a real registry.
    return { resolved: 'http://127.0.0.1:9/', registry: 'http://127.0.0.1:9/' }
  },
  async listBundles() {
    return []
  },
  list() {
    return []
  },
}

const registered = []
const ctx = {
  pluginManager,
  get(name) {
    if (name === 'profileContext') return { dir: profile }
    return undefined
  },
  effect(fn) {
    fn()
  },
  webServer: {
    register(route) {
      registered.push(route)
    },
  },
}

const mod = await import(new URL('../index.js', import.meta.url).href)
mod.apply(ctx)

const route = registered[0]
const server = createServer((req, res) => {
  route.handler(req, res).catch(() => {
    if (!res.headersSent) {
      res.statusCode = 500
      res.end('{}')
    }
  })
})
await new Promise((done) => server.listen(0, '127.0.0.1', done))
const port = server.address().port
const base = `http://127.0.0.1:${port}/api/dsh-plugin-rack`

function fail(message) {
  console.error('FAIL ' + message)
  server.close()
  // Exit at once: leaving the loop running would turn one failure into a pile
  // of ECONNREFUSED noise now that the listener is gone.
  process.exit(1)
}

async function getJob() {
  // The client socket is destroyed mid-flight on purpose, so a poll can land
  // while the server is still tearing that connection down; retry instead of
  // treating a transient ECONNRESET as the result being wrong.
  for (let attempt = 1; ; attempt += 1) {
    try {
      const response = await fetch(base + '/job')
      const body = await response.json()
      return body.job
    } catch (error) {
      if (attempt >= 10) throw error
      await new Promise((done) => setTimeout(done, 50))
    }
  }
}

// 1. Nothing has run yet.
const first = await getJob()
if (first !== null) fail('GET /job should be null before any update')
else console.log('ok   /job is empty before the first update')

// 1b. The same read carries the queue that the idle watcher works through.
const firstAnswer = await (await fetch(base + '/job')).json()
if (!Array.isArray(firstAnswer.queue) || firstAnswer.queue.length !== 0) fail('/job must report an empty queue')
else console.log('ok   /job reports an empty queue')

// 2. Start an update and drop the connection the way a closed panel does.
await new Promise((resolve, reject) => {
  const body = JSON.stringify({ names: ['rack-job-probe'] })
  const call = request_http(
    base + '/updates',
    {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'content-length': Buffer.byteLength(body),
        // 写接口要求声明意图（面板自己发请求时也带这个头）。裸 POST 会被 403。
        'x-dsh-plugin-rack': '1',
      },
    },
    (response) => {
      // A panel that is closed never reads this; drain and still destroy.
      response.resume()
    },
  )
  call.on('error', () => {})
  call.write(body)
  setTimeout(() => {
    call.destroy()
    resolve()
  }, 120)
  setTimeout(() => reject(new Error('the update call never returned')), 30000).unref()
})

// 3. The run is registered and reported as running.
let seenRunning = false
const deadline = Date.now() + 15000
let job = null
while (Date.now() < deadline) {
  job = await getJob()
  if (job !== null && job.running === true) {
    seenRunning = true
    break
  }
  await new Promise((done) => setTimeout(done, 100))
}
if (!seenRunning) {
  // The probe can fail (its registry is a closed port) before the first poll on
  // a fast runner. A finished run whose result is still readable proves the same
  // thing: it did not die with the connection that started it.
  if (job !== null && job.finishedAt !== null) console.log('ok   the run finished before the first poll')
  else fail('GET /job never reported the started update as running')
} else console.log('ok   /job reports the run while it is still going')

// 4. It reaches a terminal state without anyone reading the original response.
//    Its own budget: the previous step may already have spent most of one.
const settleDeadline = Date.now() + 20000
while (Date.now() < settleDeadline) {
  job = await getJob()
  if (job !== null && job.finishedAt !== null) break
  await new Promise((done) => setTimeout(done, 200))
}
if (job === null || job.finishedAt === null) fail('the update never settled after the client went away')
else console.log('ok   the run finished with nobody listening')

if (job.ok !== false) fail('this probe must fail (its registry is a closed port), got ok=' + String(job.ok))
else console.log('ok   the failure is reported, not swallowed')

// 5. The result is on disk for the next panel visit.
// The plugin keeps one state directory per profile (see stateDir in index.js),
// and the fake profile is basename(profile) === 'test'.
const stateDir = join(home, 'plugin-rack', 'profiles', 'test')
const jobFile = join(stateDir, 'job.json')
if (!existsSync(jobFile)) fail('job.json was not written')
else {
  const onDisk = JSON.parse(readFileSync(jobFile, 'utf8'))
  if (onDisk.id !== job.id || onDisk.finishedAt === null) fail('job.json does not match the reported run')
  else console.log('ok   job.json carries the finished run')
}

// 6. Cancelling is only offered while a run exists, and only for `cancel`.
async function postJob(payload) {
  const response = await fetch(base + '/job', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-dsh-plugin-rack': '1' },
    body: JSON.stringify(payload),
  })
  return response.status
}
const idleCancel = await postJob({ action: 'cancel' })
if (idleCancel !== 409) fail('cancelling with no run must answer 409, got ' + idleCancel)
else console.log('ok   cancelling an idle host answers 409')
const badCancel = await postJob({ action: 'boom' })
if (badCancel !== 400) fail('an unknown job action must answer 400, got ' + badCancel)
else console.log('ok   an unknown job action answers 400')

// 7. A queued update is picked up on its own, without any request driving it.
//    The probe's registry is a closed port, so this run must leave a failed job
//    and an empty queue behind: that is the watcher doing the work.
const queueFile = join(stateDir, 'queue.json')
mkdirSync(stateDir, { recursive: true })
writeFileSync(queueFile, JSON.stringify([{ kind: 'updates', names: ['rack-job-probe'], queuedAt: new Date().toISOString() }], null, 2))
const queuedJobId = job === null ? null : job.id
let pumped = false
const pumpDeadline = Date.now() + 25000
while (Date.now() < pumpDeadline) {
  const answer = await (await fetch(base + '/job')).json()
  if (answer.job !== null && answer.job.id !== queuedJobId && answer.job.finishedAt !== null) {
    pumped = true
    if (Array.isArray(answer.queue) && answer.queue.length !== 0) fail('the finished queued run must leave an empty queue')
    break
  }
  await new Promise((done) => setTimeout(done, 500))
}
if (!pumped) fail('the idle watcher never picked the queued update up')
else console.log('ok   a queued update is applied by the idle watcher')

// 8. Re-queuing the same entry must not reset its clock.
//    applyUpdates re-enqueues every time the idle wait times out, so a stuck
//    entry used to look freshly queued on every tick, forever.
{
  const first = new Date(Date.now() - 120000).toISOString()
  writeFileSync(queueFile, JSON.stringify([{ kind: 'updates', names: ['rack-queue-clock'], queuedAt: first }], null, 2))
  await new Promise((done) => setTimeout(done, 1500))
  let stuckFresh = false
  try {
    const list = JSON.parse(readFileSync(queueFile, 'utf8'))
    const one = Array.isArray(list) ? list.find((it) => it.names && it.names.includes('rack-queue-clock')) : null
    if (one && one.queuedAt !== first) stuckFresh = true
  } catch {
    // A queue file that is mid-rewrite is not a failure of this check.
  }
  if (stuckFresh) fail('re-queueing the same entry must keep its original queuedAt')
  else console.log('ok   re-queueing keeps the original queuedAt')
}

// 9. Whatever the idle watcher decides, it must not leave the entry untouched
//    forever: either it runs it or it records why it could not.
{
  writeFileSync(queueFile, JSON.stringify([{ kind: 'updates', names: ['rack-blocked-probe'], queuedAt: new Date().toISOString() }], null, 2))
  let recorded = false
  const deadline = Date.now() + 20000
  while (Date.now() < deadline) {
    let one = null
    try {
      const list = JSON.parse(readFileSync(queueFile, 'utf8'))
      one = Array.isArray(list) ? list.find((it) => it.names && it.names.includes('rack-blocked-probe')) : null
    } catch {
      one = null
    }
    if (one === null || one === undefined) {
      // It ran: the entry is gone, which is the good outcome.
      recorded = true
      break
    }
    if (typeof one.attempts === 'number' && one.attempts > 0) {
      recorded = true
      break
    }
    await new Promise((done) => setTimeout(done, 500))
  }
  if (!recorded) fail('a queued entry must either run or record why it is waiting')
  else console.log('ok   a queued entry runs or records why it waits')
}

server.close()
if (process.exitCode === 1) console.error('\nJOB_BACKGROUND_FAILED')
else console.log('\nJOB_BACKGROUND_OK')
