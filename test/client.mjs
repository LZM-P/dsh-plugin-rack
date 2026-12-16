// The Client half's decisions, without a DOM.
//
// The parts under src/client/ are plain ESM, so the logic that used to hide
// inside JSX — which badge a row gets, which state the update page is in — can
// be called directly. Only the rendering itself stays untested; everything that
// decides what to render is covered here.
//
// Run: node test/client.mjs
import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { DICT, fill, translator, pickLocale } from '../src/client/i18n.js'
import {
  failureOutcome,
  sameEnabledMap,
  partitionTargets,
  mergeUpdateReport,
  renderUpdateReport,
  badgeOf,
  updatePageState,
  updatableTotal,
  jobPhaseKey,
  formatWait,
  queueWaitNote,
  skillRootTitle,
  updateRowStatus,
  problemKind,
  problemLabelKey,
} from '../src/client/view.js'
import { CSS } from '../src/client/style.js'

let failures = 0
let checks = 0

/**
 * @param {boolean} condition
 * @param {string} label
 */
function check(condition, label) {
  checks += 1
  if (!condition) {
    failures += 1
    console.error('FAIL ' + label)
  }
}

/**
 * @param {unknown} actual
 * @param {unknown} expected
 * @param {string} label
 */
function eq(actual, expected, label) {
  check(actual === expected, label + ' — got ' + JSON.stringify(actual) + ', want ' + JSON.stringify(expected))
}

// ── i18n ──────────────────────────────────────────────────────────────────────
const enKeys = Object.keys(DICT.en).sort()
const zhKeys = Object.keys(DICT.zh).sort()
check(enKeys.length > 50, 'the dictionary carries a real panel worth of strings')
eq(enKeys.join(','), zhKeys.join(','), 'both languages define the same keys')
check(enKeys.every((key) => typeof DICT.en[key] === 'string'), 'every English entry is a string')
check(zhKeys.every((key) => typeof DICT.zh[key] === 'string'), 'every Chinese entry is a string')
eq(fill('hello {name}', { name: 'x' }), 'hello x', 'fill substitutes a placeholder')
eq(fill('no placeholders', {}), 'no placeholders', 'fill leaves text alone')
eq(fill('{a} and {b}', { a: 1, b: 2 }), '1 and 2', 'fill substitutes every placeholder')
check(translator('en')('updateNone') === DICT.en.updateNone, 'translator("en") reads the English table')
check(translator('zh')('updateNone') === DICT.zh.updateNone, 'translator("zh") reads the Chinese table')
check(typeof pickLocale === 'function', 'pickLocale is exported')

// ── failure classification ───────────────────────────────────────────────────
const plain = failureOutcome('boom', null, null)
eq(plain.kind, 'err', 'a plain failure is an error')
eq(failureOutcome('timeout', null, null).kind, 'warn', 'a timeout is only a warning')
eq(failureOutcome('timeout', { rows: [] }, { rows: [] }).kind, null, 'a healed timeout says nothing')
eq(failureOutcome('boom', { rows: [] }, { rows: [] }).kind, null, 'a healed failure says nothing')

// ── enabled map comparison ───────────────────────────────────────────────────
const rowsOn = { rows: [{ entryId: 'a', enabled: true }] }
check(sameEnabledMap(rowsOn, { rows: [{ entryId: 'a', enabled: true }] }), 'identical maps are equal')
check(
  !sameEnabledMap(rowsOn, { rows: [{ entryId: 'a', enabled: false }] }),
  'a flipped switch is a change',
)
check(!sameEnabledMap(null, rowsOn), 'a missing map is a change')
check(!sameEnabledMap(rowsOn, undefined), 'a missing map is a change the other way')

// ── update planning ──────────────────────────────────────────────────────────
const planned = partitionTargets(
  ['a', 'b', 'c', 'd'],
  [
    { name: 'b', kind: 'github' },
    { name: 'c', kind: 'tarball' },
    { name: 'd', kind: 'link' },
  ],
)
eq(planned.npm.join(','), 'a', 'npm rows are batched')
eq(planned.extras.length, 2, 'extras are carried separately')
eq(planned.extras[0].action, 'repull', 'a github row is re-pulled')
eq(planned.extras[1].action, 'pin', 'a tarball row is re-pinned')
const report = mergeUpdateReport(
  [
    { ok: true, name: 'a' },
    { ok: false, name: 'b', message: 'nope' },
  ],
  () => 'fallback',
)
eq(report.ok, false, 'any failed channel makes the batch not-ok')
eq(report.failed.length, 1, 'the failed channel is reported')
eq(report.failed[0].name, 'b', 'the failure keeps its name')
const lines = renderUpdateReport(report, {})
check(Array.isArray(lines.failed), 'the report renders failed lines as a list')
eq(lines.failed.length, 1, 'the failed channel has one line')

// ── the row badge ────────────────────────────────────────────────────────────
eq(badgeOf(undefined, undefined).kind, 'none', 'a plain npm row gets no badge')
eq(badgeOf(undefined, 'npm').kind, 'none', 'an npm-sourced row gets no badge')
eq(badgeOf(undefined, 'github').kind, 'src', 'another install source is named')
eq(badgeOf(undefined, 'file').label, 'file', 'the source is the label')
eq(badgeOf({ label: 'v2.0.0', source: 'npm' }, 'npm').kind, 'update', 'an in-range release offers a button')
eq(badgeOf({ label: 'v2.0.0', source: 'npm' }, 'npm').label, 'v2.0.0', 'the button names the release')
const oob = badgeOf({ label: 'v3.0.0', outOfRange: true, spec: '^1.0.0' }, 'npm')
eq(oob.kind, 'outOfRange', 'an out-of-range release is not a button')
eq(oob.spec, '^1.0.0', 'the warning keeps the spec the user wrote')

// ── the update page state ────────────────────────────────────────────────────
eq(updatePageState(null, false).kind, 'idle', 'before any check the page is idle')
eq(updatePageState(null, true).kind, 'checking', 'while checking the page says so')
eq(updatePageState({ ok: false, message: 'nope' }, false).identifier, undefined, 'an error state carries no id')
eq(updatePageState({ ok: false, message: 'nope' }, false).message, 'nope', 'an error keeps its message')
eq(updatePageState({ ok: true, rows: [] }, false).kind, 'none', 'no rows means nothing to do')
eq(
  updatePageState({ ok: true, rows: [{ hasUpdate: false, outOfRange: false }] }, false).kind,
  'none',
  'rows without updates mean nothing to do',
)
const oobOnly = updatePageState({ ok: true, rows: [{ hasUpdate: false, outOfRange: true }] }, false)
eq(oobOnly.kind, 'list', 'out-of-range releases alone still render a list')
eq(oobOnly.outOfRange.length, 1, 'the out-of-range row is kept')
eq(oobOnly.updatable.length, 0, 'no row claims to be updatable')
const mixed = updatePageState(
  { ok: true, rows: [{ hasUpdate: true }, { hasUpdate: false, outOfRange: true }] },
  false,
)
eq(mixed.updatable.length, 1, 'an updatable row is separated')
eq(mixed.outOfRange.length, 1, 'an out-of-range row is separated')

// ── styles ───────────────────────────────────────────────────────────────────
check(CSS.includes('.pd-row-failed'), 'the failed-row style exists')
check(CSS.includes('.pd-dot-status'), 'the status dot style exists')
check(CSS.includes('.pd-row-uninstall'), 'the uninstall control style exists')
check(CSS.includes('.pd-src-warn'), 'the out-of-range tag style exists')
check(CSS.includes('.pd-update-row-busy'), 'a row the host is updating has its own style')
check(CSS.includes('.pd-update-busy'), 'the per-row spinner is styled')
check(CSS.includes('.pd-spin-live'), 'the row actually being installed has its own spinner colour')
{
  const panel = readFileSync(join('src','client','panel.js'), 'utf8')
  check(panel.includes('SNAPSHOT_KEY'), 'the last snapshot is cached for the next open')
  check(!panel.includes('pd-skel-row'), 'no skeleton rows are rendered any more')
  check(panel.includes('applyUpdates(updatableHere)'), 'the group header can update just this page')
  check(panel.includes('onClick: () => applyUpdates()'), 'the update-page button never passes its event as a name list')
  check(panel.includes('Array.isArray(explicitNames)'), 'an explicit list is accepted, an event is not')
  check(!panel.includes('slowLoad'), 'no slow-load timer any more')
  check(panel.includes('Array.isArray(parsed.rows)'), 'a malformed cache is ignored')
  check(CSS.includes('.pd-inner'), 'the loading state keeps the same padding as the real view')
  check(panel.includes("className: 'pd-inner'"), 'the skeleton is inside the padded container')
}
{
  const panel = readFileSync(join('src','client','panel.js'), 'utf8')
  check(!panel.includes("className: 'pd-empty' }, '...'"), 'the bare ellipsis is gone')
}
{
  const panel = readFileSync(join('src','client','panel.js'), 'utf8')
  check(panel.includes('job.installing'), 'the update badge follows the current round')
}
check(CSS.includes('.pd-tag-warn'), 'the switched-off tag reuses the warn tag style')
// 回归：`.pd-group-head` 曾经少了右括号，把 `.pd-title-row` 整条规则吞进声明
// 里。标题行、徽章、计数都在那条规则上，吞掉之后它们会掉到各自独立的行。
check(
  CSS.includes('.pd-group-head{display:flex;flex-direction:column;gap:5px;padding:9px 14px 7px;background:'),
  'the group header rule is closed on its own line',
)
check(
  CSS.includes('.pd-title-row{display:flex;align-items:center;gap:8px;min-width:0}'),
  'the title row is its own rule again',
)
check(
  CSS.includes('.pd-group-external .pd-group-note'),
  'the external group states its note in a lighter-than-default tier',
)
{
  for (const [locale, dict] of Object.entries(DICT)) {
    for (const key of ['offlineTag', 'offlineHint']) {
      check(typeof dict[key] === 'string' && dict[key].length > 0, locale + ' names ' + key)
    }
  }
  const panel = readFileSync(join('src', 'client', 'panel.js'), 'utf8')
  check(panel.includes("row.composed === false"), 'the panel renders uncomposed bundles as ordinary rows')
}

// ── the update badge counts both channels ────────────────────────────────────
{
  const npm = { rows: [{ name: 'a', hasUpdate: true }, { name: 'b', hasUpdate: false }, { name: 'c', hasUpdate: true }] }
  const extras = { rows: [{ name: 'd', hasUpdate: true }, { name: 'e', hasUpdate: false }] }
  eq(updatableTotal(npm, extras), 3, 'the badge adds npm and github/tarball updates together')
  eq(updatableTotal(npm, null), 2, 'a failed extras request still counts the npm rows')
  eq(updatableTotal(null, extras), 1, 'extras alone still produce a count')
  eq(updatableTotal(null, null), 0, 'nothing loaded counts nothing')
  eq(updatableTotal({ rows: [] }, { rows: [] }), 0, 'empty answers count nothing')
  // 徽标与「全部更新 (N)」同口径：传了勾选判定就只数勾选过的行。
  eq(updatableTotal(npm, extras, () => false), 0, 'nothing ticked counts nothing on the badge')
  eq(updatableTotal(npm, extras, () => true), 3, 'everything ticked counts every channel')
  eq(
    updatableTotal(npm, extras, (name) => name === 'a' || name === 'd'),
    2,
    'the badge counts only the rows the one-click button would act on',
  )
  const panel = readFileSync(join('src', 'client', 'panel.js'), 'utf8')
  check(panel.includes('updatableTotal(updates, extras, inWatched)'), 'the badge uses the ticked count, matching the button')
  check(panel.includes('const updateRankOf = (name) =>'), 'the update page still ranks rows by what needs doing')
}

// ── a row is only an update when the target actually differs ─────────────────
{
  eq(badgeOf({ label: 'v0.4.20', from: 'v0.4.20', source: 'npm' }, 'npm').kind, 'none', 'a same-version move is not an update button')
  eq(badgeOf({ label: 'v0.4.21', from: 'v0.4.20', source: 'npm' }, 'npm').kind, 'update', 'a real version move is an update button')
  eq(badgeOf({ label: 'v0.4.21', source: 'npm' }, 'npm').kind, 'update', 'a row without a from value still shows the update')
  eq(badgeOf({ label: 'v0.4.20', from: 'v0.4.20', source: 'github' }, 'link').kind, 'src', 'a same-version github row falls back to its source tag')
}

// ── the banner names the phase the host is in ───────────────────────────────
{
  // 'start' covers the registry phase, not the idle wait: saying "waiting for
  // sessions to go idle" while the host is asking npm was a lie the user could
  // see for tens of seconds.
  eq(jobPhaseKey('start'), 'jobPhaseCheck', 'asking the registry is named as such')
  eq(jobPhaseKey('wait'), 'jobPhaseWait', 'waiting for idle sessions has its own phase')
  eq(jobPhaseKey('download'), 'jobPhaseDownload', 'downloading is named')
  eq(jobPhaseKey('install'), 'jobPhaseInstall', 'installing is named')
  eq(jobPhaseKey('rollback'), 'jobRollingBack', 'a rollback keeps its warning wording')
  eq(jobPhaseKey(null), null, 'a settled job has no phase')
  eq(jobPhaseKey(undefined), null, 'an unknown phase adds nothing')
  for (const [locale, dict] of Object.entries(DICT)) {
    for (const key of ['jobPhaseWait', 'jobPhaseDownload', 'jobPhaseInstall', 'rowUpdating']) {
      check(typeof dict[key] === 'string' && dict[key].length > 0, locale + ' names ' + key)
    }
  }
}

// ── the update page is the roster editor ────────────────────────────────────
{
  const panel = readFileSync(join('src','client','panel.js'), 'utf8')
  check(panel.includes('const updateCandidates = (() =>'), 'the bulk list is derived, not stored twice')
  check(panel.includes('const updateRoster ='), 'the update roster is a separate list')
  check(panel.includes('info.hasUpdate === true'), 'a row with nothing to install is not drawn as a version move')
  check(panel.includes('const updateRankOf = (name) =>'), 'the roster ranks a row by whether it has a newer version')
  check(panel.includes('updateRankOf(left.name)'), 'the roster order uses that rank, not the bare name')
  check(panel.includes('info.outOfRange === true'), 'a version out of range ranks just below the new ones')
  check(panel.includes('row.description !== row.name'), 'a package whose description is its own name takes no subtitle')
  check(panel.includes("t('updateTagNew')"), 'a newer row carries a short badge')
  check(CSS.includes('.pd-update-sub'), 'the description subtitle is styled')
  check(CSS.includes('.pd-update-tag'), 'the newer badge is styled')
  check(!panel.includes('pd-update-meta'), 'no empty meta tag is rendered next to the name')
  check(panel.includes('const isWatched = (row)'), 'watching a plugin for updates is not the same as 自动')
  check(panel.includes("entryId: row.entryId, update }"), 'the update roster is written through its own field')
  // 判据必须和行上标签同源：updateRowStatus 说 update 才算，不是「查过就算」。
  check(panel.includes("kind === 'update'"), 'only ticked rows that can actually be installed are candidates')
  check(panel.includes('onChange: () => setWatched(row, !on)'), 'the update-page checkbox writes the update roster, not the auto one')
  // 就地一键更新必须同时满足两件事：勾选过，且真的能装（kind === 'update'）。
  check(panel.includes('isWatched(row) &&'), 'the group one-click button ignores unticked rows')
  check(!panel.includes('setPicked'), 'no separate transient selection any more')
  check(panel.includes("t('upToDate')"), 'a row with nothing to install says so')
  check(panel.includes('row.self !== true && isPlugin(row)'), 'the update page lists installed plugins, not core packages')
  check(panel.includes('const enqueueUpdate = React.useCallback'), 'a second update is queued instead of refused')
  check(panel.includes('prev.indexOf(clean) >= 0 ? prev : [...prev, clean]'), 'the queue never holds the same package twice')
  check(panel.includes('/queue/add'), 'the queue entries are handed to the host, not kept in memory')
  check(panel.includes("action: action || 'file-upgrade'"), 'the queued extras keep their install action')
  check(panel.includes("t('queueHint')"), 'the pill explains that it will queue')
  check(panel.includes('const jobRunning = job !== null'), 'the update job flag is separate from the bulk flag')
}
// ── the skills page is the rack's own, not a bridge to another plugin ───────
{
  const panel = readFileSync(join('src', 'client', 'panel.js'), 'utf8')
  const host = readFileSync(join('index.js'), 'utf8')
  check(!panel.includes('dsh-skills-manager'), 'the client never mentions another skills plugin')
  check(!panel.includes('mgrRequest'), 'the client has no third-party request helper')
  check(panel.includes("await request('/skills'"), 'the panel reads skills from its own host route')
  check(panel.includes("'/skills/toggle'"), 'the switch writes the rack own state')
  check(host.includes("path === '/skills'"), 'the host serves the skill list itself')
  check(host.includes("path === '/skills/toggle'"), 'the host owns the skill switch')
  check(host.includes('createSkillPolicyProvider'), 'the host plugs a provider into the core skills service')
  check(host.includes("ctx.get('skills')"), 'the provider goes through the shipped service, not a private one')
  check(!panel.includes("key: 'skills'"), 'skills is not a tab in the plugin page bar')
  check(panel.includes("setView('skills')"), 'skills is its own page, opened from a switcher')
  check(panel.includes("className: 'pd-views'"), 'the skills entry is a grey switcher under the title')
  check(panel.includes("view === 'skills' ? t('titleSkills') : t('title')"), 'the header title follows the page')
  check(panel.includes('const loadSkills = React.useCallback'), 'skills state loads through its own callback')
  check(panel.includes('const skillsFetched = React.useRef(false)'), 'a prefetched scan is not repeated when the page opens')
  check(panel.includes('const timer = setTimeout(run, 1200)'), 'the prefetch is deferred so it does not race the plugin list')
  check(panel.includes("const SKILLS_SNAPSHOT_KEY = 'plugin-rack:skills-snapshot'"), 'the last scan is cached so the page paints instantly')
  check(panel.includes('void loadSkills(hadCache)'), 'a cached paint stays quiet instead of showing the loading pill over old data')
  check(panel.includes("t('skillsStale')"), 'a failed rescan keeps the old list and says so')
  check(panel.includes('root.writable === false'), 'read-only roots keep their switch disabled')
  check(panel.includes('!!skill.shadowedBy || skill.loadable === false || root.enabled === false'), 'shadowed/unloadable skills cannot be toggled')
  check(panel.includes("typeof skillsData.summary.total === 'number'"), 'the switcher count survives a snapshot without summary')
  check(panel.includes('group.skills.every((skill) => !!skill.shadowedBy)'), 'a root made only of shadowed copies starts collapsed')
  check(panel.includes('pd-name-main pd-name-fixed'), 'a long skill name keeps its width instead of being squeezed by the description')
  const skillKeys = [
    'titleSkills', 'subtitleSkills', 'viewPlugins', 'viewSkills', 'unitSkills', 'skillsSearch', 'skillsEmpty',
    'skillsLoadFailed', 'skillsStale', 'skillEnabled', 'skillDisabled',
    'skillToggleFailed', 'skillToggle', 'skillNoDesc', 'skillPath', 'skillRoot', 'skillScope',
    'scopeUser', 'scopeProject', 'skillTokens', 'skillInvocation', 'invocAll',
    'invocManual', 'invocNone', 'skillNote', 'skillShadowed', 'skillShadowedBy',
    'skillLinked', 'skillInvalid', 'skillDiagnostics',
  ]
  for (const key of skillKeys) {
    check(typeof DICT.en[key] === 'string' && DICT.en[key] !== '', 'en dictionary has ' + key)
    check(typeof DICT.zh[key] === 'string' && DICT.zh[key] !== '', 'zh dictionary has ' + key)
  }
}
// ── the queue banner explains why it is waiting ──────────────────────────────
{
  eq(formatWait(5000), '5s', 'a short wait reads in seconds')
  eq(formatWait(120000), '2m', 'a two-minute wait reads in minutes')
  eq(formatWait(3600000), '1h', 'a whole hour drops the minute part')
  eq(formatWait(5400000), '1h 30m', 'an hour and a half keeps both parts')
  eq(formatWait(-1), '', 'a negative duration says nothing')
  eq(queueWaitNote([], formatWait), '', 'an empty queue explains nothing')
  eq(queueWaitNote([{ kind: 'updates', names: ['a'], queuedAt: new Date().toISOString() }], formatWait), '', 'a queue that has never been refused stays quiet')
  const blocked = [{
    kind: 'updates',
    names: ['a'],
    queuedAt: new Date(Date.now() - 120000).toISOString(),
    blockedAt: new Date().toISOString(),
    attempts: 3,
  }]
  const note = queueWaitNote(blocked, formatWait)
  check(note.indexOf('2m') >= 0, 'a refused entry reports how long it has waited')
  check(note.indexOf('3') >= 0, 'a refused entry reports how many times it tried')
}

// ── "install now" is an explicit choice, not the default ─────────────────────
{
  const panel = readFileSync(join('src', 'client', 'panel.js'), 'utf8')
  const index = readFileSync(join('index.js'), 'utf8')
  check(panel.includes('const applyUpdates = React.useCallback(async (explicitNames, force) =>'), 'the update path takes an explicit force flag')
  check(panel.includes('force === true ? { names: plan.npm, force: true } : { names: plan.npm }'), 'only a forced run asks the host to skip the wait')
  check(panel.includes("t('queueForce')"), 'the queue banner offers the escape hatch')
  check(panel.includes("t('queueForceHint')"), 'the escape hatch says what it risks')
  check(index.includes('const force = body.force === true'), 'the host accepts force only when asked')
  check(index.includes('if (force) {'), 'the gate wait gives up when forced')
  check(index.includes('ungated.forced = true'), 'a forced run is marked as forced, not as a missing gate')
  check(index.includes("...(forced ? { forced: true } : {})"), 'the result tells the caller it was forced')
  check(!panel.includes('applyUpdates(candidatesRef.current, true)'), 'nothing forces automatically')
  eq(DICT.en.queueForce, 'Install now', 'the English label names the action')
  eq(DICT.zh.queueForce, '立即安装', 'the Chinese label names the action')
  check(DICT.en.queueForceHint.indexOf('waiting') >= 0, 'the English hint says what is being skipped')
  check(DICT.zh.queueForceHint.indexOf('不等') >= 0, 'the Chinese hint says what is being skipped')
}

// ── skill roots are named in the reader's language ───────────────────────────
{
  const zh = translator('zh')
  const en = translator('en')
  eq(skillRootTitle({ key: 'user', label: 'user' }, zh), '我的技能', 'the user root is named in Chinese')
  eq(skillRootTitle({ key: 'agents', label: 'agents' }, zh), '共享技能', 'the shared root is named in Chinese')
  eq(skillRootTitle({ key: 'plugins', label: 'plugins' }, zh), '插件自带', 'the bundled root is named in Chinese')
  eq(skillRootTitle({ key: 'user', label: 'user' }, en), 'Your skills', 'the same root is named in English')
  eq(skillRootTitle({ key: 'future-scope', label: 'future-scope' }, zh), 'future-scope', 'an unknown root keeps its own label')
  eq(skillRootTitle({ key: 'project:D:\\YCW\\demo', label: 'project' }, zh), '当前项目', 'a project root with a path suffix is named in Chinese')
  eq(skillRootTitle({ key: 'project-agents:D:\\YCW\\demo', label: 'project' }, zh), '当前项目（共享）', 'the shared project root is named in Chinese too')
  eq(skillRootTitle({ key: 'project:D:\\YCW\\demo', label: 'project' }, en), 'This project', 'the scoped lookup works in English as well')
  eq(skillRootTitle({ key: 'future-scope:whatever', label: 'Custom' }, zh), 'Custom', 'an unknown scoped key still shows the host label')
  eq(skillRootTitle({ key: 'future-scope', label: 'Custom' }, zh), 'Custom', 'an unknown key still shows the host label')
  eq(skillRootTitle(null, zh), '', 'a missing root names nothing instead of crashing')
}

// ── "nothing to update" is not a failure ─────────────────────────────────────
{
  const panel = readFileSync(join('src', 'client', 'panel.js'), 'utf8')
  const index = readFileSync(join('index.js'), 'utf8')
  check(index.includes('unchanged: true'), 'a run with nothing eligible reports success, not an error')
  check(index.includes('没有可升级的版本'), 'the host names the reason instead of saying "failed"')
  check(index.includes('job.unchanged ='), 'the no-op flag reaches job.json')
  check(panel.includes("current.ok === true && current.unchanged === true"), 'the background toast reads the no-op flag first')
  check(panel.includes("t('jobNothing')"), 'the panel says there was nothing to do')
  check(!/if \(targets\.length === 0\) return \{ ok: false/.test(index), 'an empty target list is never reported as a failure')
  eq(DICT.en.jobNothing, 'Nothing needed updating', 'the English no-op label is plain')
  eq(DICT.zh.jobNothing, '没有需要更新的内容', 'the Chinese no-op label is plain')
}

// ── there is a way to reach the repository ───────────────────────────────────
{
  const panel = readFileSync(join('src', 'client', 'panel.js'), 'utf8')
  check(panel.includes("const REPO_URL = 'https://github.com/LZM-P/dsh-plugin-rack'"), 'the panel knows where its own repository lives')
  check(panel.includes('href: REPO_URL'), 'the star control is a real link, not a script popup')
  check(panel.includes("target: '_blank'"), 'clicking it opens a new tab')
  check(panel.includes("rel: 'noreferrer noopener'"), 'the new tab cannot reach back through window.opener')
  check(!/window\.open\(REPO_URL/.test(panel), 'no popup call that an extension would block')
  eq(DICT.en.star, 'Star on GitHub', 'the English label says what happens')
  eq(DICT.zh.star, '去 GitHub 点个赞', 'the Chinese label says what happens')
  check(DICT.en.starHint.length > 0 && DICT.zh.starHint.length > 0, 'both tooltips explain the click')
}

// ── the reload button does not pretend to check for updates ──────────────────
{
  // "刷新" reads as "check for updates"; this control only re-reads state.
  eq(DICT.zh.refresh, '重新读取', 'the Chinese label says re-read, not refresh')
  eq(DICT.en.refresh, 'Reload', 'the English label says reload, not refresh')
  check(DICT.zh.refreshHint.indexOf('不会检查新版本') >= 0, 'the Chinese tooltip rules out an update check')
  check(DICT.en.refreshHint.indexOf('does not check') >= 0, 'the English tooltip rules out an update check')
  const panel = readFileSync(join('src', 'client', 'panel.js'), 'utf8')
  check(panel.includes("title: t('refreshHint')"), 'the toolbar button carries that tooltip')
}

// ── the generated file is in sync with its parts ─────────────────────────────
// ── the update page never calls an unchecked or failed row "已是最新" ─────────
{
  eq(updateRowStatus(null, null).kind, 'unchecked', 'a row with no check result is unchecked, not current')
  eq(updateRowStatus({ error: 'registry answered 500', current: '1.0.0' }, null).kind, 'error', 'a failed registry read is an error')
  eq(updateRowStatus({ error: 'boom', current: '1.0.0' }, null).error, 'boom', 'the failure text reaches the row')
  eq(
    updateRowStatus({ hasUpdate: true, current: '1.0.0', latest: '1.1.0', error: null }, null).kind,
    'update',
    'a real newer release is an update',
  )
  eq(
    updateRowStatus({ hasUpdate: false, outOfRange: true, current: '1.0.0', latest: '2.0.0', spec: '^1.0.0' }, null).kind,
    'outOfRange',
    'a newer release outside the declared range is not "已是最新"',
  )
  eq(
    updateRowStatus({ hasUpdate: false, outOfRange: false, current: '1.0.0', latest: '1.0.0', error: null }, null).kind,
    'current',
    'only a successful check with nothing newer is current',
  )
  eq(
    updateRowStatus({ hasUpdate: false, outOfRange: false, current: '1.0.0', latest: '1.0.0', error: null }, null).current,
    '1.0.0',
    'a current row still names its version',
  )
  eq(updateRowStatus(null, { hasUpdate: true, current: '1.0.0', latest: '2.0.0', source: 'github' }).kind, 'update', 'the extra channel can make a row updatable')
  eq(updateRowStatus(null, { hasUpdate: true, current: '1.0.0', latest: '2.0.0', source: 'github' }).source, 'github', 'the extra channel names its source')
  eq(updateRowStatus({ error: 'boom' }, { hasUpdate: true, current: '1', latest: '2' }).kind, 'error', 'a failed npm check is not hidden by an extra update')
  // github rows carry head.sha, file rows latestRelease, tarball rows npmLatest.
  eq(
    updateRowStatus(null, { kind: 'github', hasUpdate: true, current: '1.0.0', installedCommit: 'aaa', head: { sha: 'bbbbbbb' } }).kind,
    'update',
    'a github row with a new head is an update',
  )
  eq(
    updateRowStatus(null, { kind: 'github', hasUpdate: true, current: '1.0.0', installedCommit: 'aaa', head: { sha: 'bbbbbbb' } }).latest,
    'bbbbbbb',
    'the github target names the short commit',
  )
  eq(
    updateRowStatus(null, { kind: 'file', hasUpdate: true, current: '1.0.0', latestRelease: { version: '2.0.0' } }).latest,
    '2.0.0',
    'a file row takes its target from the release version',
  )
  eq(
    updateRowStatus(null, { kind: 'tarball', hasUpdate: true, current: '1.0.0', npmLatest: '1.5.0' }).latest,
    '1.5.0',
    'a tarball row takes its target from npmLatest',
  )
  eq(
    updateRowStatus(null, { kind: 'github', hasUpdate: false, current: '1.0.0', installedCommit: null, head: { sha: 'bbbbbbb' } }).kind,
    'noUpstream',
    'a github row whose local pin is unreadable cannot be called current',
  )
  // The exact lie the user complained about: a link row was never compared.
  eq(updateRowStatus(null, { kind: 'link', current: '0.5.7' }).kind, 'noUpstream', 'a linked package has nothing to compare and is not "已是最新"')
  eq(updateRowStatus(null, { kind: 'other', current: '0.5.7' }).kind, 'noUpstream', 'an unclassified install has nothing to compare either')
  eq(updateRowStatus({ hasUpdate: false, current: '1.0.0', latest: '1.0.0', error: null }, null).kind, 'current', 'a real equal comparison is still current')
  eq(updateRowStatus(null, { kind: 'github', hasUpdate: false, current: '1.0.0', installedCommit: 'aaa', head: { sha: 'aaa' } }).kind, 'current', 'a github row on the same commit is current')
}

// ── problems are rows too: an incompatible bundle must be findable ────────────
{
  eq(problemKind({ phase: 'failed' }), 'failed', 'a failed fiber is a problem')
  eq(problemKind({ problem: 'incompatible' }), 'incompatible', 'an incompatible bundle is a problem')
  eq(problemKind({ problem: 'missing' }), 'missing', 'a missing package is a problem')
  eq(problemKind({ phase: 'active', problem: null }), null, 'a healthy row has no problem')
  eq(problemKind({}), null, 'an empty row has no problem')
  eq(problemLabelKey('incompatible'), 'problemIncompatible', 'incompatibility has its own label')
  eq(problemLabelKey('failed'), 'problemFailed', 'a load failure has its own label')
  eq(problemLabelKey('missing'), 'problemMissing', 'a missing package has its own label')
  eq(problemLabelKey('something-else'), 'problemError', 'an unknown problem falls back to a generic label')
  eq(problemLabelKey(null), null, 'no problem means no label')
  const panel = readFileSync(join('src', 'client', 'panel.js'), 'utf8')
  check(panel.includes("problemKind(row) !== null"), 'the 问题 tab is driven by the problem classifier')
  check(panel.includes('data.rows.filter'), 'the problem count is computed from real rows, not a missing summary')
  // 用户明确要求用「异常」：这个页收集的是真的出错的行，不是泛泛的「问题」。
  eq(DICT.zh.tabFailed, '异常', 'the tab keeps the name 异常')
  check(DICT.zh.updateUnchecked.length > 0 && DICT.en.updateUnchecked.length > 0, 'the unchecked state is translated')
  check(DICT.zh.updateCheckFailed.length > 0 && DICT.en.updateCheckFailed.length > 0, 'the failed-check state is translated')
}

// ── the banner names the real stage and a pending restart ─────────────────────
{
  eq(jobPhaseKey('resolve'), 'jobPhaseResolve', 'the resolve/download stage has a label')
  eq(jobPhaseKey('swap'), 'jobPhaseSwap', 'the hot-swap stage has a label')
  eq(jobPhaseKey('start'), 'jobPhaseCheck', 'the registry phase no longer claims to be waiting for idle sessions')
  const panel = readFileSync(join('src', 'client', 'panel.js'), 'utf8')
  check(panel.includes('restartPending'), 'the panel renders the restart-pending notice')
  check(DICT.zh.restartPending.indexOf('重启') >= 0, 'the Chinese notice says a restart is needed')
  // Sentence-initial "Restart" is capitalised; match case-insensitively.
  check(DICT.en.restartPending.toLowerCase().indexOf('restart') >= 0, 'the English notice says a restart is needed')
  check(DICT.zh.updateNoUpstream.length > 0 && DICT.en.updateNoUpstream.length > 0, 'the no-upstream state is translated')
  check(DICT.zh.jobPhaseCheck.length > 0 && DICT.en.jobPhaseCheck.length > 0, 'the check stage is translated')
}

// ── 已安装列表收所有装上的行；问题只是标记，不是隐藏 ────────────────────────
{
  const panel = readFileSync(join('src', 'client', 'panel.js'), 'utf8')
  // 用户的原话：「这里既然是已安装插件，那不管是什么情况的插件应该都能看到。
  // 有问题就在后面加上标签或者整条变颜色」。问题行不是「未安装」。
  check(!/const isPlugin = \(row\) => [^;]*problemKind\(row\) === null/.test(panel), 'the installed page does not hide rows that have a problem')
  check(!/const isCore = \(row\) => [^;]*problemKind\(row\) === null/.test(panel), 'the core page does not hide them either')
  check(panel.includes('pd-row-problem'), 'a problem row is marked on the row itself')
  eq(DICT.zh.tabFailed, '异常', 'the tab keeps the name the user asked for')
  eq(DICT.en.tabFailed, 'Errors', 'the English tab matches')
  // 「已关闭」必须只由真正的 enabled===false 决定，不能由 composed===false 推断：
  // 版本不兼容的包 composed 是 false，但它的开关是开着的，两个标签互相打架。
  check(!/row\.composed === false\) tags\.push\([^)]*offlineTag/.test(panel), 'a composed:false row is not labelled switched off')
  check(panel.includes('row.enabled === false'), 'the switched-off tag follows the real switch state')
}

// ── 「全部更新」只数真正能更新的行 ──────────────────────────────────────────
{
  // 有新版但超出声明范围的行（outOfRange）不能算进一键更新：点了它也不会升，
  // 按钮数字还会比实际能装的多——用户看到「全部更新 (1)」但列表里一行都没有
  // 「可更新」，就是这个 bug 的另一面。
  const panel = readFileSync(join('src', 'client', 'panel.js'), 'utf8')
  // 候选集的构建段不能再靠 updateOf.has（「查过」）判可更新。
  const start = panel.indexOf('const updateCandidates = (() => {')
  const body = start === -1 ? '' : panel.slice(start, panel.indexOf('})();', start))
  check(start !== -1, 'the update candidates block exists')
  // 只查代码行：注释里提到 updateOf.has 是在解释它为什么被换掉。
  const code = body
    .split('\n')
    .filter((line) => !/^\s*(\/\/|\*|\/\*)/.test(line))
    .join('\n')
  check(!code.includes('updateOf.has('), 'the update page button counts only rows that can actually be installed')
  // 主列表的「就地一键更新」是另一个入口，同一个坑：它以前也只查 updateOf.has。
  const here = panel.indexOf('const updatableHere = current.rows')
  const hereBody = here === -1 ? '' : panel.slice(here, panel.indexOf('.map((row) => row.name);', here))
  check(here !== -1, 'the in-page update button exists')
  check(
    !hereBody.includes('updateOf.has(') && hereBody.includes("kind === 'update'"),
    'the in-page update button counts only rows that can actually be installed',
  )
}

const build = spawnSync(process.execPath, ['scripts/build-client.mjs', '--check'], { encoding: 'utf8' })
eq(build.status, 0, 'client.js matches src/client/*.js (run node scripts/build-client.mjs)')

if (failures > 0) {
  console.error('CLIENT_FAIL ' + failures + '/' + checks)
  process.exit(1)
}
console.log('CLIENT_OK ' + checks)
