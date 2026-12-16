/**
 * Client half of the plugin rack.
 *
 * GENERATED FILE — edit src/client/*.js and run `node scripts/build-client.mjs`.
 * The module loader takes one plain script, so the parts are concatenated here
 * instead of being imported at runtime.
 */
window.__ModuleLoader__.load({
  id: 'dsh-plugin-rack',
  factory(require) {
    const DICT = {
      en: {
        title: 'Plugin rack',
        subtitle: 'Per-plugin power switch and an auto/manual flag that decides who follows the one-click actions.',
        // "Refresh" reads as "check for updates" to most people, and this
        // button does not do that: it re-reads the state the host already has.
        refresh: 'Reload',
        refreshHint: 'Re-read the current state. This does not check for new versions.',
        star: 'Star on GitHub',
        starHint: 'Open the repository and leave a star',
        enableAll: 'Turn all on',
        disableAll: 'Turn all off',
        markAllAuto: 'All auto',
        markNoneAuto: 'All manual',
        groupCoreHidden: 'Switched off by a bundle',
        groupCoreHiddenNote: 'Hidden by dsh-ops, not broken — turn off hideOfficialTools there to restore them',
        colPower: 'On/off',
        colMode: 'Mode',
        modeAuto: 'Auto',
        modeManual: 'Manual',
        search: 'Search plugins...',
        shown: 'shown',
        auto: 'auto',
        on: 'on',
        off: 'off',
        failed: 'failed',
        empty: 'No plugin matches this filter.',
        titleSkills: 'Skills',
        subtitleSkills: 'Switches are stored by skills-manager as a local policy; no skill file is touched. When a name exists in several folders, only one copy is active and the rest are marked overridden.',
        skillsStale: 'Rescan failed, showing the last result',
        viewPlugins: 'Plugins',
        viewSkills: 'Skills',
        unitSkills: 'skills',
        skillsSearch: 'Search skills...',
        skillsEmpty: 'No skill matches this filter.',
        skillsLoadFailed: 'Could not load skills',
        skillEnabled: 'Skill enabled',
        skillDisabled: 'Skill disabled',
        skillToggleFailed: 'Skill switch failed',
        skillToggle: 'Enable/disable skill',
        skillNoDesc: 'No description',
        skillPath: 'Path',
        skillRoot: 'Source',
        skillScope: 'Scope',
        scopeUser: 'user',
        scopeProject: 'project',
        skillTokens: '≈ tokens',
        skillInvocation: 'Invocation',
        invocAll: 'model + user',
        invocManual: 'user only',
        invocNone: 'blocked',
        skillNote: 'Note',
        skillShadowed: 'shadowed',
        skillShadowedBy: 'Shadowed by {source}',
        skillLinked: 'linked',
        skillInvalid: 'not loadable',
        skillDiagnostics: 'diagnostics',
        skillExternal: 'other agent',
        skillManagedBy: '{tool} owns this folder; the rack never writes it',
        loadFailed: 'Could not load plugins',
        hostMissing: 'The Host half did not answer. It may be disabled, or the app needs a restart.',
        readOnly: 'read-only',
        rawManagement: 'core',
        rawUnaddressable: 'unaddressable',
        selfTag: 'this plugin',
        rosterEmpty: 'The auto list is empty: mark the plugins you want the one-click actions to cover.',
        persisted: 'Auto list saved to',
        memoryOnly: '(memory only this session)',
        bulkConfirmOn: 'Turn on {n} plugin(s) on this page?',
        bulkConfirmOff: 'Turn off {n} plugin(s) on this page?',
        bulkConfirmSave: 'One write to the profile file (not one switch at a time); it takes effect after a restart or the next hot swap.',
        bulkConfirmOk: 'Do it',
        bulkCancel: 'Cancel',
        saveApplied: 'Written to the profile file; it takes effect after a restart or the next hot swap.',
        done: 'Saved',
        withFailures: 'Saved with {n} failure(s)',
        withGuarded: '{n} skipped (this panel cannot switch itself off)',
        withUnchanged: '{n} already in that state',
        nothingToDo: 'Nothing to change',
        runningBulk: 'Working… {n}/{total}',
        stop: 'Stop',
        stopping: 'Stopping…',
        selfLocked: 'The dashboard cannot switch itself',
        loading: 'loading',
        bulkNote: 'Nothing ticked has a newer version',
        pickHint: 'Tick a plugin to include it in one-click update',
        rosterTallyLabel: 'In one-click update',
        selectAllRoster: 'All',
        selectNoneRoster: 'None',
        orphanRow: 'no entry',
        upToDate: 'up to date',
        updateTagNew: 'update',
        detail: 'Details',
        dModule: 'Module',
        dEntry: 'Entry id',
        dPatch: 'Patch id',
        dPhase: 'State',
        dMode: 'One-click',
        dModeAuto: 'follows the auto list',
        dModeManual: 'excluded from one-click',
        dOfficial: 'Official',
        dManageable: 'Toggleable',
        dReason: 'Read-only reason',
        dDiagnostic: 'Error',
        dProblem: 'Problem',
        yes: 'yes',
        no: 'no',
        close: 'Close',
        links: 'Links',
        dVersion: 'Version',
        dLicense: 'License',
        dAuthor: 'Author',
        dDir: 'Directory',
        dDeps: 'Dependencies',
        detailFail: 'Could not load details',
        uninstall: 'Uninstall',
        uninstallConfirm: 'Click again to really uninstall',
        uninstallRunning: 'Uninstalling…',
        uninstallDone: 'Uninstalled',
        uninstallFailed: 'Uninstall failed',
        uninstallWarn: 'Removes the package and its entry in this profile. Make sure you have a backup.',
        uninstallFreeModel: 'This plugin is what provides your free model — uninstalling it takes that away.',
        uninstallUnavailable: 'Could not load the uninstallable list',
        uninstallTitle: 'Uninstall this plugin (click again to confirm)',
        installTitle: 'Install',
        installSpecPlaceholder: 'package name, e.g. dsh-better-sidebar',
        installCheck: 'Check',
        installRun: 'Install',
        installRunning: 'Installing…',
        installOk: 'Registry accepts this',
        installRefused: 'Not installable',
        installDone: 'Installed',
        installConflicts: '{n} conflict(s) detected; the new row was auto-disabled',
        installBuild: 'This package wants to run build scripts; the host needs to approve it first.',
        none: '—',
        tabPlugins: 'Installed',
        tabCore: 'Core',
        tabFailed: 'Errors',
        tabUpdates: 'Updates',
        checkUpdates: 'Check for updates',
        updateAll: 'Update all',
        updateNone: 'Everything is up to date',
        srcLocalFile: 'local tarball',
        srcLocalLink: 'local link',
        srcOther: 'other',
        updateChecking: 'Asking the npm registry…',
        updateWait: 'A session is still running; try again once it is idle',
        updateDone: 'Updated',
        updateRestart: 'Restart DSH once to load the new versions',
        updatePartialSwap: 'Some packages are live, some need a restart',
        updateSwapped: 'New versions are live; refresh the page for client-side plugins',
        updateOutOfRange: 'outside the declared range',
        updateOutOfRangeHint: 'Newest {v} does not satisfy "{spec}" — not updated by default',
        updateNow: 'Update just this plugin',
        jobRunning: 'Host is updating in the background · {n} plugins',
        queuedNote: 'Waiting for the current job ({n})',
        queueClear: 'Clear queue',
        updateQueued: 'Queued',
        queueHint: 'It installs right after the current job finishes',
        // The headings the host returns a root by. Unknown keys fall back to
        // whatever the host labelled them, so a new scope is never mislabelled.
        'skillRoot:user': 'Your skills',
        'skillRoot:agents': 'Shared skills',
        'skillRoot:plugins': 'Bundled with plugins',
        'skillRoot:project': 'This project',
        'skillRoot:project-agents': 'This project (shared)',
        queueForce: 'Install now',
        queueForceHint: 'Install without waiting for the running session. Files are replaced while that turn is still using them.',
        jobRollingBack: 'Rolling back — this cannot be cancelled',
        jobPhaseWait: 'waiting for sessions to go idle',
        offlineTag: 'switched off',
        offlineHint: 'installed, but not composed — switching it on loads it again',
        jobPhaseDownload: 'downloading',
        jobPhaseInstall: 'installing',
        jobPhaseResolve: 'resolving, downloading and writing files',
        jobPhaseSwap: 'swapping in the new code',
        updateUnchecked: 'not checked',
        updateCheckFailed: 'check failed',
        updateNoUpstream: 'nothing to compare',
        jobPhaseCheck: 'asking the registry',
        problemIncompatible: 'incompatible with this DSH',
        problemFailed: 'load failed',
        problemMissing: 'package files missing',
        problemError: 'composition failed',
        restartPending: 'Installed on disk, but the old code is still running. Restart DSH to activate: {names}',
        rowUpdating: 'updating',
        jobDone: 'Background update finished',
        jobNothing: 'Nothing needed updating',
        jobFailed: 'Background update failed',
        jobInterrupted: 'The last update never finished (host restarted or interrupted)',
        connLost: 'The host reloaded its config to apply the change; refresh if the list looks stale',
        jobCancel: 'Cancel',
        updateRolledBack: 'Rolled back',
        updateFailed: 'Failed',
        updateNothing: 'Nothing to update for those packages',
        updateUnknown: 'unknown',
        updatePartial: '{n} of {total} groups failed — the rest went through',
        viewLog: 'Last log',
        logEmpty: 'No update log yet',
        logPath: 'Log file',
        dFunction: 'What it does',
        phaseActive: 'Running',
        phaseFailed: 'Failed',
        phaseLoading: 'Loading',
        phaseOff: 'Stopped',
        reasonManagement: 'Managed by the core',
        reasonUnaddressable: 'Not addressable',
        homepage: 'Homepage',
        unitPlugins: 'plugins',
      },
      zh: {
        title: '插件管理',
        subtitle: '每个插件一个开关，外加「自动 / 手动」标记：只有标为自动的插件才受一键开启 / 关闭影响。',
        refresh: '重新读取',
        refreshHint: '重新读取当前状态，不会检查新版本。',
        star: '去 GitHub 点个赞',
        starHint: '打开仓库，给个 Star',
        enableAll: '一键全部开启',
        disableAll: '一键全部关闭',
        colPower: '开关',
        colMode: '模式',
        markAllAuto: '全部设为自动',
        markNoneAuto: '全部设为手动',
        groupCoreHidden: '被插件包关闭',
        groupCoreHiddenNote: '被 dsh-ops 隐藏，并非故障——关掉那边的 hideOfficialTools 即可恢复',
        modeAuto: '自动',
        modeManual: '手动',
        search: '搜索插件…',
        shown: '显示',
        auto: '自动',
        on: '启用',
        off: '禁用',
        failed: '异常',
        empty: '没有符合筛选条件的插件。',
        titleSkills: '技能管理',
        subtitleSkills: '开关记在 skills-manager 的本地策略里，不动技能文件；同名技能只生效一份，其余标「被覆盖」。',
        skillsStale: '重扫失败，显示的是上次结果',
        viewPlugins: '插件',
        viewSkills: '技能',
        unitSkills: '个技能',
        skillsSearch: '搜索技能…',
        skillsEmpty: '没有符合筛选条件的技能。',
        skillsLoadFailed: '技能列表加载失败',
        skillEnabled: '技能已启用',
        skillDisabled: '技能已停用',
        skillToggleFailed: '技能开关失败',
        skillToggle: '启用/停用技能',
        skillNoDesc: '无简介',
        skillPath: '路径',
        skillRoot: '来源',
        skillScope: '范围',
        scopeUser: '用户',
        scopeProject: '项目',
        skillTokens: '≈ token',
        skillInvocation: '调用方式',
        invocAll: '模型+用户',
        invocManual: '仅用户',
        invocNone: '已禁止',
        skillNote: '备注',
        skillShadowed: '被覆盖',
        skillShadowedBy: '被 {source} 覆盖',
        skillLinked: '链接',
        skillInvalid: '不可加载',
        skillDiagnostics: '诊断',
        skillExternal: '外部',
        skillManagedBy: '{tool} 的目录，rack 不写入',
        loadFailed: '无法读取插件列表',
        hostMissing: '宿主端没有响应：插件可能被停用，或需要重启。',
        readOnly: '只读',
        rawManagement: '核心',
        rawUnaddressable: '无法定位配置行',
        selfTag: '本插件',
        rosterEmpty: '自动清单为空：请先把要参与一键操作的插件设为「自动」。',
        persisted: '自动清单已保存到',
        memoryOnly: '（本次仅存于内存）',
        bulkConfirmOn: '确认开启这一页的 {n} 个插件？',
        bulkConfirmOff: '确认关闭这一页的 {n} 个插件？',
        bulkConfirmSave: '只写一次配置文件（不逐个开关）；重启或下次热替换后才生效。',
        bulkConfirmOk: '就这么做',
        bulkCancel: '取消',
        saveApplied: '已写入配置文件；重启 DSH 或下次热替换后才生效。',
        done: '已保存',
        withFailures: '已保存，{n} 个失败',
        withGuarded: '已跳过 {n} 个（面板不能把自己关掉）',
        withUnchanged: '{n} 个本来就是这个状态',
        nothingToDo: '没有需要改的插件',
        runningBulk: '正在处理… {n}/{total}',
        stop: '停止',
        stopping: '正在停止…',
        selfLocked: '面板不能关闭自己',
        loading: '加载中',
        bulkNote: '勾选里没有带新版的插件',
        pickHint: '勾上的插件才参与一键更新',
        rosterTallyLabel: '参与一键更新',
        selectAllRoster: '全选',
        selectNoneRoster: '全不选',
        orphanRow: '无入口',
        upToDate: '已是最新',
        updateTagNew: '有新版',
        detail: '详细信息',
        dModule: '模块',
        dEntry: '配置行',
        dPatch: '补丁 id',
        dPhase: '运行状态',
        dMode: '一键操作',
        dModeAuto: '参与自动清单',
        dModeManual: '不参与一键操作',
        dOfficial: '官方',
        dManageable: '可开关',
        dReason: '只读原因',
        dDiagnostic: '错误',
        dProblem: '问题类型',
        yes: '是',
        no: '否',
        close: '关闭',
        links: '链接',
        dVersion: '版本',
        dLicense: '许可',
        dAuthor: '作者',
        dDir: '目录',
        dDeps: '依赖',
        detailFail: '无法加载详情',
        uninstall: '卸载',
        uninstallConfirm: '再点一下真的卸载',
        uninstallRunning: '正在卸载…',
        uninstallDone: '已卸载',
        uninstallFailed: '卸载失败',
        uninstallWarn: '会删掉这个包，并从本 profile 的启用清单里移除它。请确认你有备份。',
        uninstallFreeModel: '这个插件就是给你提供免费模型的，卸掉它模型就没了。',
        uninstallUnavailable: '拿不到可卸载列表',
        uninstallTitle: '卸载这个插件（再点一下确认）',
        installTitle: '安装',
        installSpecPlaceholder: '包名，例如 dsh-better-sidebar',
        installCheck: '检查',
        installRun: '安装',
        installRunning: '正在安装…',
        installOk: '可以安装',
        installRefused: '装不了',
        installDone: '已安装',
        installConflicts: '检测到 {n} 处冲突，已自动禁用新装的行',
        installBuild: '这个包要跑构建脚本，需要宿主先批准。',
        none: '—',
        tabPlugins: '已安装插件',
        tabCore: '核心组件',
        tabFailed: '异常',
        tabUpdates: '更新',
        checkUpdates: '检查更新',
        updateAll: '全部更新',
        updateNone: '已经是最新版本',
        srcLocalFile: '本地文件包',
        srcLocalLink: '本地软链',
        srcOther: '其他',
        updateChecking: '正在查询 npm…',
        updateWait: '有会话正在运行，等它结束后再试',
        updateDone: '已更新',
        updateRestart: '重启一次 DSH 让新版本生效',
        updatePartialSwap: '部分包已生效，部分需要重启',
        updateSwapped: '新版本已即时生效；界面类插件刷新页面即可',
        updateOutOfRange: '超出声明范围',
        updateOutOfRangeHint: '最新 {v} 不满足「{spec}」，默认不更新',
        updateNow: '只更新这一个插件',
        jobRunning: '宿主正在后台更新 · {n} 个插件',
        queuedNote: '等当前任务跑完就装（{n} 个）',
        queueClear: '清空队列',
        updateQueued: '已排队',
        queueHint: '当前任务结束后自动装它',
        'skillRoot:user': '我的技能',
        'skillRoot:agents': '共享技能',
        'skillRoot:plugins': '插件自带',
        'skillRoot:project': '当前项目',
        'skillRoot:project-agents': '当前项目（共享）',
        queueForce: '立即安装',
        queueForceHint: '不等正在跑的会话结束就装。那一轮会话可能读到半新半旧的模块。',
        jobRollingBack: '正在回滚，这一步不能取消',
        jobPhaseWait: '等待会话空闲',
        offlineTag: '已关闭',
        offlineHint: '已安装但没有装配；打开开关就会重新加载',
        jobPhaseDownload: '正在下载',
        jobPhaseInstall: '正在安装',
        jobPhaseResolve: '解析、下载并写入文件',
        jobPhaseSwap: '热替换新代码',
        updateUnchecked: '未检查',
        updateCheckFailed: '检查失败',
        updateNoUpstream: '无从比较',
        jobPhaseCheck: '正在查询版本',
        problemIncompatible: '与当前 DSH 不兼容',
        problemFailed: '加载失败',
        problemMissing: '包文件缺失',
        problemError: '装配失败',
        restartPending: '已装进目录，但还在跑旧代码；重启 DSH 后生效：{names}',
        rowUpdating: '更新中',
        jobDone: '后台更新已完成',
        jobNothing: '没有需要更新的内容',
        jobFailed: '后台更新失败',
        jobInterrupted: '上次更新没跑完（宿主重启或中断）',
        connLost: '宿主为应用这次改动重载了配置，连接断了一下；列表没更新就刷新页面',
        jobCancel: '取消',
        updateRolledBack: '已回滚',
        updateFailed: '失败',
        updateNothing: '选中的这些包没有可更新的内容',
        updateUnknown: '未知',
        updatePartial: '{total} 组里 {n} 组失败，其余已完成',
        viewLog: '上次日志',
        logEmpty: '还没有更新日志',
        logPath: '日志文件',
        dFunction: '具体功能',
        phaseActive: '运行中',
        phaseFailed: '异常',
        phaseLoading: '加载中',
        phaseOff: '已停止',
        reasonManagement: '由核心统一管理',
        reasonUnaddressable: '无法寻址',
        homepage: '主页',
        unitPlugins: '个插件',
      },
    };

    // 哪个任务的结果已经报过了。存在 localStorage 里，面板关掉再打开不会重复弹。
    const JOB_SEEN_KEY = 'plugin-rack:seenJob';
    const LANG_KEY = 'plugin-rack:lang';
    // 上一次拿到的 /state，用来在打开面板的那一秒先把界面画出来。
    const SNAPSHOT_KEY = 'plugin-rack:snapshot';
    const DEFAULT_LANG = 'zh';

    function storedLang() {
      try {
        const value = window.localStorage.getItem(LANG_KEY);
        return value === 'zh' || value === 'en' ? value : null;
      } catch (error) {
        void error;
        return null;
      }
    }

    function pickLocale() {
      const stored = storedLang();
      return stored === null ? DEFAULT_LANG : stored;
    }

    function fill(text, vars) {
      if (vars === undefined) return text;
      return text.replace(/\{(\w+)\}/g, (all, key) =>
        Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : all,
      );
    }

    function translator(locale) {
      const table = DICT[locale] || DICT.en;
      return (key, vars) => fill(table[key] !== undefined ? table[key] : DICT.en[key] || key, vars);
    }

    const DEFAULT_TIMEOUT_MS = 120000;
    // 技能扫描要逐个读 SKILL.md，比普通 GET 慢；但再慢也不该无限等，
    // 卡住时让面板自己报错比一直转圈强。
    const SKILL_SCAN_TIMEOUT_MS = 30000;

    /**
     * 一次失败的写操作该显示什么。
     *
     * 单独抽出来是为了能被真正测到：它原来是三段 if 嵌在 run() 的 catch 里，
     * 只能靠 grep 源码判断"这行还在不在"，而 bug（load() 返回 undefined 时
     * 走到 sameEnabledMap 里炸掉）恰恰是 grep 查不出来的。
     *
     * 返回 { kind: null } 表示"什么都不弹"——操作其实生效了。
     */
    function failureOutcome(message, expected, healed) {
      if (expected !== null && expected !== undefined && sameEnabledMap(expected, healed)) {
        return { kind: null };
      }
      if (message === 'unreachable' || message === 'timeout') return { kind: 'warn', reason: 'connLost' };
      return { kind: 'err', text: message };
    }

    /**
     * 两份列表的「哪一行是开着的」是否一致。
     *
     * 只比 enabled，不比别的字段：重载之后 fiber id、phase、详情缓存都可能变，
     * 但「用户想关掉的那几个确实关掉了」才是判断这次操作成没成的依据。
     */
    function sameEnabledMap(left, right) {
      // 两个都要先用真值判空：`!== null` 拦不住 undefined，而 load() 在失败
      // 分支返回 null、在旧版本里返回 undefined，两种都会到这里来。
      if (!left || !right) return false;
      if (!Array.isArray(left.rows) || !Array.isArray(right.rows)) return false;
      const flat = new Map();
      for (const row of left.rows) flat.set(row.entryId, row.enabled === true);
      for (const row of right.rows) {
        const want = flat.get(row.entryId);
        // 只比两份都在的行：重载期间某些行可能短暂消失，那不是「操作失败」。
        if (want === undefined) continue;
        if (want !== (row.enabled === true)) return false;
      }
      return true;
    }

    // The Host can legitimately sit on a write for a long time: it waits for an
    // idle session (3 min), runs pnpm (25 min) and, if that fails, restores the
    // manifests and re-syncs node_modules with another pnpm run (25 min).
    // 60 minutes keeps the panel from giving up while the Host is still
    // working — otherwise the UI reports a failure for a run that succeeds.
    const WRITE_TIMEOUT_MS = 60 * 60 * 1000;

    /**
     * 把勾选的包名按更新通道分组。
     *
     * 精确版本锁定的依赖由 POST /updates 一次 pnpm 装完；github / 本地压缩包 /
     * 压缩包地址各自有一个 `/extras` 动作，必须逐个跑。分成纯函数是为了能真的
     * 测到——这个分组错了，`file:` 包会被送进 /updates，然后被 eligibleDeps
     * 静默过滤掉，界面既不报错也不装。
     */
    function partitionTargets(names, extrasRows) {
      const byName = new Map();
      for (const row of Array.isArray(extrasRows) ? extrasRows : []) {
        if (row !== null && typeof row === 'object' && typeof row.name === 'string') byName.set(row.name, row);
      }
      const npm = [];
      const extras = [];
      for (const name of Array.isArray(names) ? names : []) {
        const row = byName.get(name);
        if (row === undefined) {
          npm.push(name);
          continue;
        }
        if (row.kind === 'github') extras.push({ name, action: 'repull' });
        else if (row.kind === 'file') extras.push({ name, action: 'file-upgrade' });
        else if (row.kind === 'link') continue; // 软链没有「升级」这回事
        else if (row.kind === 'tarball') extras.push({ name, action: 'pin' });
        // 读不出来源（kind: 'other'）的行不猜动作：猜成 pin 会对着一个不是
        // 压缩包地址的 spec 调 /extras，只会换来一句「不是压缩包安装的包」。
        // 它本来也不会被勾选（服务端不给 hasUpdate），这里只是把不确定性说清楚。
        else continue;
      }
      return { npm, extras };
    }

    /**
     * 把各通道的结果合并成一条给面板看的报告。
     *
     * 关键约束：每一条都必须保留，包括失败的那条。以前这里是
     * `parts.filter(one => one.ok !== true)`，但 request() 在 ok !== true 时
     * 直接抛错，所以那个 filter 永远为空，updatePartial 一次都不会显示；
     * 而且「一个渠道失败就整批中断、后面一个都不跑」也藏在同一处。
     * 现在调用方逐条收集 { ok, ... }，这里只负责汇总。
     */
    function mergeUpdateReport(results, messageFor) {
      const list = Array.isArray(results) ? results : [];
      // 没有任何渠道真的跑过（比如勾的全是软链包）：返回空，让调用方知道
      // 「这次什么都没做」，而不是编一个 ok:true 的空报告。
      if (list.length === 0) return undefined;
      const failed = list.filter((one) => one !== null && typeof one === 'object' && one.ok !== true);
      if (list.length === 1) {
        // 单通道时保留原始字段（log / hotSwap / restart 面板要靠它显示详情），
        // 但失败必须走 collectFailures 归一化 —— /updates 和 /extras 抛错时
        // 返回的是 { ok:false, name, message }（可能还带一个 failed 对象），
        // 渲染端只认数组。
        const only = list[0];
        if (only !== null && typeof only === 'object' && only.ok !== true) {
          return Object.assign({}, only, { failed: collectFailures(only) });
        }
        return only;
      }
      const updated = [];
      for (const one of list) {
        if (one !== null && typeof one === 'object' && Array.isArray(one.updated)) {
          for (const item of one.updated) updated.push(item);
        }
      }
      // 每个包的 from/to 不在 extras 的返回里，改用它的 name + to 也能说明白。
      for (const one of list) {
        if (one === null || typeof one !== 'object') continue;
        if (typeof one.name === 'string' && typeof one.to === 'string') {
          updated.push({ name: one.name, to: one.to });
        }
      }
      // 只要有一个渠道真的热替换成功，代码就是活的，不该再要求重启。
      // 之前 restart 取 `some(one => one.restart === true)`、hotSwap 取最后一条，
      // 于是「npm 渠道热替换成功 + extras 渠道没跑热替换」会被报成"需重启"。
      // hotSwap 是「整批的代码换没换干净」，不能拿某一个渠道的结果代表全部。
      // 各渠道管的是不同的包：npm 那条热替换成功，不代表 extras 那个包的变更
      // 也生效了。界面只看 hotSwap.ok 决定显示「已热替换」还是「需重启」
      // （restart 字段没有任何渲染消费点），所以这里必须是合取：
      // 只有每一个真的做过热替换的渠道都成功，才算整批成功。
      const swapAttempts = list
        .map((one) => (one !== null && typeof one === 'object' ? one.hotSwap : undefined))
        .filter((one) => one !== undefined && one !== null);
      const anySwapFailed = swapAttempts.some((one) => one.ok !== true);
      const allSwapOk = swapAttempts.length > 0 && !anySwapFailed;
      // 任何一个渠道说「要重启」，就得提示重启：那是它自己管的包没换进去。
      const restart =
        list.some((one) => one !== null && typeof one === 'object' && one.restart === true) || anySwapFailed;
      // 失败原因优先展示（它带 reason），否则第一个成功的。
      const hotSwap =
        swapAttempts.find((one) => one.ok !== true) ??
        (swapAttempts.length > 0 ? swapAttempts[0] : undefined);
      const log = list
        .map((one) => (one !== null && typeof one === 'object' ? one.log : undefined))
        .filter((one) => typeof one === 'string');
      // 「排队」不是「已更新」：任何一个渠道说它在等会话空闲，整批就不能报
      // 「已更新 (N)」——那 N 里根本没装上它。unchanged（已经最新）同理，
      // 是成功的空操作，不该混进 updated 计数。
      const queuedCount = list.filter(
        (one) => one !== null && typeof one === 'object' && one.ok === true && one.queued === true,
      ).length;
      const unchangedCount = list.filter(
        (one) => one !== null && typeof one === 'object' && one.ok === true && one.unchanged === true,
      ).length;
      return {
        ok: failed.length === 0,
        ...(queuedCount > 0 ? { queued: true, queuedCount } : {}),
        ...(unchangedCount > 0 ? { unchangedCount } : {}),
        updated,
        // 多通道也走 collectFailures：它会把每个渠道的 failed.output 展开出来，
        // 而不只看顶层 message。之前这里手写了一遍，正好把服务端回滚时的
        // pnpm 输出吞掉 —— 混了 github / file / tarball 的全选是这个按钮的主场景。
        failed: failed.flatMap((one) => collectFailures(one)),
        restart,
        hotSwap,
        // 部分渠道换了、部分没换：界面上要说「部分需重启」，不能只说成功或失败。
        partialSwap: swapAttempts.length > 1 && allSwapOk === false && swapAttempts.some((one) => one.ok === true),
        log: log.length > 0 ? log[log.length - 1] : undefined,
        message:
          failed.length === 0
            ? undefined
            : messageFor === undefined
              ? undefined
              : messageFor(failed.length, list.length),
      };
    }

    /**
     * 把更新报告渲染成面板用的几行文本。
     *
     * 单独抽出来是因为这里踩过坑：`failed` 在单通道时是对象、合并后是数组，
     * 而渲染端一律按对象读 `failed.name`，多通道部分失败时详情行变成
     * "undefined: "，恰好把「哪个渠道挂了、为什么」这个最该说的信息丢掉。
     * `from` 同理：extras 的结果只有 name + to，模板写死 item.from 会渲染成
     * "b undefined → 3.0.0"。
     *
     * 返回 { updated: string[], failed: string[] }，每一行都已经拼好。
     */
    function renderUpdateReport(report, options) {
      const unknown = options !== undefined && options !== null && typeof options.unknown === 'string'
        ? options.unknown
        : '?';
      const shown = [];
      const failedLines = [];
      if (report === null || report === undefined || typeof report !== 'object') {
        return { updated: shown, failed: failedLines };
      }
      const updated = Array.isArray(report.updated) ? report.updated : [];
      for (const item of updated) {
        if (item === null || typeof item !== 'object') continue;
        const name = typeof item.name === 'string' && item.name !== '' ? item.name : unknown;
        const to = item.to === undefined || item.to === null || item.to === '' ? unknown : String(item.to);
        // 没有 from 时只写目标版本：编一个假的起点比不写更误导。
        const from = item.from === undefined || item.from === null || item.from === '' ? null : String(item.from);
        shown.push(from === null ? name + '  → ' + to : name + '  ' + from + ' → ' + to);
      }
      // failed 可能是数组（合并后的报告）也可能是单个对象（/updates 原样返回）。
      const raw = Array.isArray(report.failed) ? report.failed : report.failed === undefined || report.failed === null ? [] : [report.failed];
      for (const item of raw) {
        if (item === null || typeof item !== 'object') continue;
        const name = typeof item.name === 'string' && item.name !== '' ? item.name : unknown;
        const output = item.output === undefined || item.output === null ? '' : String(item.output);
        failedLines.push(name + ': ' + output.slice(-600));
      }
      return { updated: shown, failed: failedLines };
    }

    /**
     * 把一个抛出的失败包装成报告条目。
     *
     * request() 现在把整个响应体挂在 error.data 上，因为服务端失败时常常带着
     * 细节 —— 回滚那段 pnpm 输出就放在 data.failed.output 里。之前只留 message，
     * 于是「为什么失败」永远到不了界面。
     */
    function failureEntry(error, fallbackName) {
      const detail =
        error !== null && typeof error === 'object' && error.data !== undefined && error.data !== null
          ? error.data
          : null;
      const base = detail !== null && typeof detail === 'object' ? detail : {};
      const message = error !== null && typeof error === 'object' && typeof error.message === 'string' ? error.message : String(error);
      return Object.assign({}, base, {
        ok: false,
        name: typeof base.name === 'string' && base.name !== '' ? base.name : fallbackName,
        message,
      });
    }

    /**
     * 从一个失败结果里取出所有该展示的详情行。
     *
     * 这是单/多通道都必须走同一条路的归一化点：服务端失败时会把回滚那段
     * pnpm 输出放在 failed.output 里（failureEntry 会把它展开到顶层 failed
     * 字段），而渠道自己还有一句短 message —— 两者都要保留。
     *
     * 之前单通道分支手写了一遍、多通道分支又手写了一遍，后者只看顶层
     * message/output、不读 one.failed.output，于是「混了 github / file /
     * tarball 的全选」这个主场景把 pnpm 输出吞掉了。抽出来共用，加渠道时
     * 不会再漏一次。
     *
     * 返回 [{ name, output }]；数组和单个对象两种形态都吃，空值不产出假行。
     */
    function collectFailures(one) {
      const lines = [];
      if (one === null || one === undefined || typeof one !== 'object') return lines;
      const push = (name, output) => {
        const label = typeof name === 'string' && name !== '' ? name : '';
        const text = output === undefined || output === null ? '' : String(output);
        // 名字和原因都空的条目没有信息量，别在界面上占一行。
        if (label === '' && text === '') return;
        lines.push({ name: label, output: text });
      };
      // 先放服务端带回来的详情（它们更具体，通常带 pnpm 输出）。
      const nested = one.failed;
      if (Array.isArray(nested)) {
        for (const item of nested) {
          if (item === null || item === undefined || typeof item !== 'object') continue;
          push(item.name, item.output ?? item.message);
        }
      } else if (nested !== null && nested !== undefined && typeof nested === 'object') {
        push(nested.name, nested.output ?? nested.message);
      }
      // 再放这一层自己的短消息。名字缺失时用顶层 name 补上，否则用户只看到
      // 一句无所指的「已回滚」。
      const ownName = typeof one.name === 'string' && one.name !== '' ? one.name : '';
      const ownMessage = one.message === undefined || one.message === null ? '' : String(one.message);
      if (ownMessage !== '') {
        // 嵌套详情已经用同样的文本占过位就不再重复。
        const already = lines.some((line) => line.output === ownMessage);
        if (!already) push(ownName, ownMessage);
      } else if (ownName !== '' && lines.length === 0) {
        push(ownName, '');
      }
      // 同一行被重复收集过就只留一条（嵌套详情和顶层消息常常是同一句话）。
      const seen = new Set();
      return lines.filter((line) => {
        const key = line.name + '\u0000' + line.output;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }


/**
 * What to show at the right end of an installed plugin row.
 *
 * The cases are deliberately distinct: a plain npm install gets no label at all
 * (it is the default — a label there is pure noise), a row installed some other
 * way gets a small tag naming the source, and a row with an update gets a button
 * — unless the release sits outside the version range the user wrote, in which
 * case a button would be a lie, so it becomes a warning tag instead.
 *
 * @param {object|undefined} info  the check result for this row, if any
 * @param {string|undefined} src  how the row itself was installed
 * @returns {{kind: 'none'}|{kind: 'src', label: string}|{kind: 'outOfRange', label: string, spec: string}|{kind: 'update', label: string, source: string}}
 */
function badgeOf(info, src) {
  if (info === undefined || info === null) {
    return src === undefined || src === 'npm' ? { kind: 'none' } : { kind: 'src', label: src };
  }
  if (info.outOfRange === true) {
    return { kind: 'outOfRange', label: info.label ?? '', spec: info.spec ?? '' };
  }
  // A row is only worth an update button when the target differs from what is
  // installed. The check used to trust hasUpdate alone, so a snapshot taken
  // while pnpm was still writing node_modules could draw "v0.4.20 ➡ v0.4.20"
  // and offer a button that had nothing to install.
  if (typeof info.from === 'string' && info.from !== '' && info.label === info.from) {
    return src === undefined || src === 'npm' ? { kind: 'none' } : { kind: 'src', label: src };
  }
  return { kind: 'update', label: info.label ?? '', source: info.source ?? 'npm' };
}

/**
 * Which of the update page's states to render.
 *
 * 'none' used to be decided on hasUpdate alone, which made the page claim there
 * was nothing to do while listing out-of-range releases underneath. Both counts
 * decide it now.
 *
 * @param {{ok?: boolean, message?: string, rows?: Array<{hasUpdate?: boolean, outOfRange?: boolean}>}|null} updates
 * @param {boolean} checking
 * @returns {{kind: 'idle'|'checking'|'error'|'none'|'list', message?: string, updatable?: Array<object>, outOfRange?: Array<object>}}
 */
function updatePageState(updates, checking) {
  if (updates === null || updates === undefined) {
    return { kind: checking === true ? 'checking' : 'idle' };
  }
  if (updates.ok !== true) return { kind: 'error', message: String(updates.message ?? 'error') };
  const rows = Array.isArray(updates.rows) ? updates.rows : [];
  const updatable = rows.filter((row) => row.hasUpdate === true);
  const outOfRange = rows.filter((row) => row.outOfRange === true);
  if (updatable.length === 0 && outOfRange.length === 0) return { kind: 'none' };
  return { kind: 'list', updatable: updatable, outOfRange: outOfRange };
}

/**
 * 这一行是不是「有问题的插件」。
 *
 * 问题不只有 fiber 加载失败：宿主判定版本不兼容（dsh-ops 之于 DSH 0.3.0-rc.1）
 * 的包 enabled:true 却一个条目都不装配，由后端合成行并标 problem；包目录被删
 * 也一样。统一在这里判，问题页签、计数和行内标签才不会各说各话。
 *
 * @param {object} row
 * @returns {'failed'|'incompatible'|'missing'|'error'|string|null}
 */
function problemKind(row) {
  if (row === null || typeof row !== 'object') return null;
  if (typeof row.problem === 'string' && row.problem !== '') return row.problem;
  if (row.phase === 'failed') return 'failed';
  return null;
}

/**
 * 问题类型对应的文案 key。未知类型也要有个说法，不能渲染成空白标签。
 *
 * @param {string|null} kind
 * @returns {string|null}
 */
function problemLabelKey(kind) {
  if (kind === null || kind === undefined) return null;
  if (kind === 'incompatible') return 'problemIncompatible';
  if (kind === 'failed') return 'problemFailed';
  if (kind === 'missing') return 'problemMissing';
  return 'problemError';
}

/**
 * 更新页一行右侧到底该写什么。
 *
 * 旧逻辑只有「有新版 / 已是最新」两种，于是没查过的行、registry 读失败的行、
 * 新版超出声明范围的行全被写成「已是最新」——用户看到的就是一整列假话。
 * 现在五种状态分开：unchecked（没查过）、error（检查失败，附原因）、
 * outOfRange（有新版但不在声明范围）、update（可更新）、current（查过且真最新）。
 *
 * @param {object|null} info   /updates 里这一包的结果
 * @param {object|null} extra  github / file / tarball 渠道里这一包的结果
 * @returns {{kind: 'unchecked'|'error'|'outOfRange'|'update'|'current'|'noUpstream', current: string, latest: string, source: string, spec: string, error: string|null, kindOf: string}}
 */
function updateRowStatus(info, extra) {
  const one = info !== null && info !== undefined && typeof info === 'object' ? info : null;
  const two = extra !== null && extra !== undefined && typeof extra === 'object' ? extra : null;
  const pick = (key) => {
    if (one !== null && typeof one[key] === 'string' && one[key] !== '') return one[key];
    if (two !== null && typeof two[key] === 'string' && two[key] !== '') return two[key];
    return '';
  };
  // 非 npm 渠道各自用不同的字段报「目标版本」：github 报 head.sha，本地压缩包
  // 报 latestRelease.version，压缩包地址报 npmLatest。以前只认 latest，于是
  // 这三类行的按钮渲染成 `v1.2.3 → v`（箭头后面是空的）。
  const targetOf = () => {
    if (two === null) return '';
    if (two.kind === 'github') {
      const head = two.head;
      if (head !== null && typeof head === 'object' && typeof head.sha === 'string' && head.sha !== '') {
        return head.sha.slice(0, 7);
      }
      return '';
    }
    if (two.kind === 'file') {
      const release = two.latestRelease;
      if (release !== null && typeof release === 'object' && typeof release.version === 'string') return release.version;
      return '';
    }
    if (typeof two.npmLatest === 'string' && two.npmLatest !== '') return two.npmLatest;
    return '';
  };
  const current = pick('current');
  const source = pick('source');
  const spec = pick('spec');
  // 安装方式（github / file / tarball / link…）：界面靠它决定显示什么来源标签。
  const kindOf = two !== null && typeof two.kind === 'string' ? two.kind : one !== null && typeof one.kind === 'string' ? one.kind : '';
  const latest = pick('latest') !== '' ? pick('latest') : targetOf();
  const failure = one !== null && one.error ? one.error : two !== null && two.error ? two.error : null;
  if (failure !== null && failure !== undefined && failure !== '') {
    return { kind: 'error', error: String(failure), current, latest, source, spec, kindOf };
  }
  if ((one !== null && one.hasUpdate === true) || (two !== null && two.hasUpdate === true)) {
    return { kind: 'update', error: null, current, latest, source, spec, kindOf };
  }
  if ((one !== null && one.outOfRange === true) || (two !== null && two.outOfRange === true)) {
    return { kind: 'outOfRange', error: null, current, latest, source, spec, kindOf };
  }
  if (one === null && two === null) {
    return { kind: 'unchecked', error: null, current: '', latest: '', source: '', spec: '', kindOf: '' };
  }
  // 走到这里就必须证明「确实比较过」。软链、认不出安装方式、以及 github 行
  // 读不到本地 pin 的情况都没有可比对象——把它们写成「已是最新」正是用户
  // 抱怨的那一整列假话。
  const compared = one !== null ? (typeof one.latest === 'string' && one.latest !== '') : targetOf() !== '';
  const pinned = two === null || two.kind !== 'github' || (typeof two.installedCommit === 'string' && two.installedCommit !== '');
  if (!compared || !pinned) {
    return { kind: 'noUpstream', error: null, current, latest, source, spec, kindOf };
  }
  return { kind: 'current', error: null, current, latest, source, spec, kindOf };
}

/**
 * How many entries across both channels can be updated right now.
 *
 * The 更新 tab badge used to read the npm answer alone (`updates.updates`) while
 * the 「全部更新」button counted the github / tarball rows too, so a panel with
 * one github update showed "更新 7" next to "全部更新 (8)".
 *
 * @param {{rows?: Array<object>}|null} updates
 * @param {{rows?: Array<object>}|null} extras
 * @returns {number}
 */
function updatableTotal(updates, extras, isWatched) {
  const countOf = (answer) => {
    if (answer === null || typeof answer !== 'object' || !Array.isArray(answer.rows)) return 0;
    return answer.rows.filter(
      (row) =>
        row !== null &&
        typeof row === 'object' &&
        row.hasUpdate === true &&
        // 一键更新只动勾选过的行。徽标若按「全部可更新」计数，就会和
        // 「全部更新 (N)」对不上——13 对 12 就是这么来的。
        (typeof isWatched === 'function' ? isWatched(row.name) === true : true),
    ).length;
  };
  return countOf(updates) + countOf(extras);
}

/**
 * Which dictionary key describes the phase the host job is in.
 *
 * @param {string|null|undefined} phase
 * @returns {string|null}
 */
/**
 * 宿主 /job 返回的队列条目（{kind:'updates',names:[…]} / {kind:'extras',name}）
 * 归一化成包名数组。面板的行内按钮和横幅都按名字比对；直接把对象数组塞进去，
 * indexOf(row.name) 永远 -1，queued.join(', ') 还会渲染成 [object Object]。
 *
 * @param {unknown} queue
 * @returns {string[]}
 */
/**
 * The heading for one skill scan root.
 *
 * The host reports that root by a stable key (`user`, `agents`, `plugins`, ...)
 * and the panel used to print it verbatim, so a Chinese UI showed `user` and
 * `shared` and `plugins`. The key is still the identity; only the words change.
 * An unknown key falls back to whatever label the host sent, then to the key,
 * so a future scope is never silently renamed into something wrong.
 *
 * @param {{ key?: string, label?: string }} root
 * @param {(key: string) => string} t
 * @returns {string}
 */
function skillRootTitle(root, t) {
  const key = root !== null && typeof root === 'object' ? String(root.key ?? '') : '';
  // 外部工具那一组的标题就是工具名（Codex / Claude Code …）。产品名不翻译，
  // 也不该被字典里漏掉一个键就退化成 "external:codex"。
  if (root !== null && typeof root === 'object' && typeof root.tool === 'string' && root.tool !== '') {
    return root.tool;
  }
  if (key !== '') {
    const lookup = (name) => {
      const translated = t('skillRoot:' + name);
      // A missing dictionary entry comes back as the key itself; treat that as
      // "no translation" rather than printing "skillRoot:user" to a user.
      return typeof translated === 'string' && translated !== '' && translated !== 'skillRoot:' + name ? translated : null;
    };
    const direct = lookup(key);
    if (direct !== null) return direct;
    // 项目级根带路径后缀（project:D:\… / project-agents:D:\…），字典里只有
    // 裸前缀；取第一个冒号前的部分再查一次，中文界面才不会露出英文 label。
    const colon = key.indexOf(':');
    if (colon > 0) {
      const scoped = lookup(key.slice(0, colon));
      if (scoped !== null) return scoped;
    }
  }
  if (root !== null && typeof root === 'object' && typeof root.label === 'string' && root.label !== '') return root.label;
  return key;
}

/**
 * A duration in words, for the queue banner.
 *
 * @param {number} ms
 * @returns {string}
 */
function formatWait(ms) {
  if (typeof ms !== 'number' || !Number.isFinite(ms) || ms < 0) return '';
  const seconds = Math.round(ms / 1000);
  if (seconds < 60) return seconds + 's';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return minutes + 'm';
  const hours = Math.floor(minutes / 60);
  return hours + 'h' + (minutes % 60 === 0 ? '' : ' ' + (minutes % 60) + 'm');
}

/**
 * Why a queued entry has not run yet, in one short line.
 *
 * The idle watcher only takes an entry when every Agent can be claimed. A
 * session that never goes idle blocks the queue indefinitely, and the banner
 * used to say only "已排队" — the same words whether the run was about to
 * start or had been stuck for an hour.
 *
 * @param {unknown} queue  the host's queue array from /job
 * @param {(ms: number) => string} formatWait  turns a duration into words
 * @returns {string} '' when there is nothing to explain
 */
function queueWaitNote(queue, formatWait) {
  if (!Array.isArray(queue) || queue.length === 0) return '';
  const blocked = queue.filter(
    (item) => item !== null && typeof item === 'object' && typeof item.blockedAt === 'string',
  );
  if (blocked.length === 0) return '';
  const first = blocked[0];
  const since = Date.parse(first.queuedAt);
  const waited = Number.isFinite(since) ? Math.max(0, Date.now() - since) : null;
  const attempts = typeof first.attempts === 'number' ? first.attempts : null;
  const parts = [];
  if (waited !== null && typeof formatWait === 'function') parts.push(formatWait(waited));
  if (attempts !== null) parts.push('×' + String(attempts));
  return parts.join(' · ');
}

function queueNames(queue) {
  if (!Array.isArray(queue)) return [];
  const names = [];
  for (const item of queue) {
    if (typeof item === 'string') {
      if (item !== '' && names.indexOf(item) < 0) names.push(item);
      continue;
    }
    if (item === null || typeof item !== 'object') continue;
    const many = Array.isArray(item.names) ? item.names : typeof item.name === 'string' ? [item.name] : [];
    for (const name of many) {
      if (typeof name === 'string' && name !== '' && names.indexOf(name) < 0) names.push(name);
    }
  }
  return names;
}

function jobPhaseKey(phase) {
  // 'start' 覆盖 beginJob 之后、pnpm 之前的 registry 查询段；它以前映射到
  // 「等待会话空闲」，于是查 npm 的那几十秒被说成在等会话，两个事实混成一个。
  if (phase === 'start') return 'jobPhaseCheck';
  if (phase === 'wait') return 'jobPhaseWait';
  if (phase === 'download') return 'jobPhaseDownload';
  if (phase === 'install') return 'jobPhaseInstall';
  if (phase === 'resolve') return 'jobPhaseResolve';
  if (phase === 'swap') return 'jobPhaseSwap';
  if (phase === 'rollback') return 'jobRollingBack';
  return null;
}

    const CSS = [
      '.pd-root{display:flex;flex-direction:column;height:100%;min-height:0;box-sizing:border-box;',
      'background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary)}',
      '.pd-scroll{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden}',
      '.pd-inner{max-width:960px;margin:0 auto;padding:20px 24px 32px;box-sizing:border-box}',
      '.pd-head{display:flex;align-items:flex-start;justify-content:space-between;gap:16px;margin-bottom:14px}',
      '.pd-title{font-size:15px;font-weight:600;line-height:22px}',
      '.pd-sub{font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary);margin-top:2px}',
      '.pd-views{display:inline-flex;gap:2px;margin-top:10px;padding:3px;border-radius:10px;background:var(--dsw-alias-bg-layer-2)}',
      '.pd-view{appearance:none;border:none;background:transparent;font:inherit;font-size:12px;line-height:18px;cursor:pointer;',
      'padding:3px 10px;border-radius:8px;color:var(--dsw-alias-label-secondary);display:inline-flex;align-items:center;gap:6px}',
      '.pd-view:hover{background:var(--dsw-alias-interactive-bg-hover)}',
      '.pd-view-on{background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-weight:600;box-shadow:0 1px 2px rgba(0,0,0,.08)}',
      '.pd-view-n{font-size:11px;font-weight:500;color:var(--dsw-alias-label-tertiary)}',
      '.pd-view-on .pd-view-n{color:inherit;opacity:.7}',
      '.pd-head-act{display:flex;flex-direction:column;align-items:flex-end;gap:10px;flex:none}',
      '.pd-close{appearance:none;font:inherit;font-size:15px;line-height:15px;width:24px;height:24px;padding:0;',
      'margin-left:14px;border-radius:7px;cursor:pointer;flex:none;',
      'border:1px solid var(--dsw-alias-border-l2);background:var(--dsw-alias-bg-layer-2);',
      'color:var(--dsw-alias-state-error-primary)}',
      '.pd-close:hover{background:var(--dsw-alias-interactive-bg-hover-danger);',
      'border-color:var(--dsw-alias-state-error-primary)}',
      '.pd-lang{margin-left:auto;flex:none}',
      '.pd-stats{align-items:center}',
      '.pd-stat{appearance:none;font:inherit;font-size:12px;color:var(--dsw-alias-label-secondary);',
      'padding:2px 6px;margin:0 -2px;border:1px solid transparent;border-radius:6px;background:transparent;cursor:pointer}',
      '.pd-stat:hover{background:var(--dsw-alias-interactive-bg-hover)}',
      '.pd-stat-on{border-color:var(--dsw-alias-border-l3);background:var(--dsw-alias-bg-layer-2);',
      'color:var(--dsw-alias-label-primary)}',
      '.pd-link{color:var(--dsw-alias-state-business-primary);text-decoration:none}',
      '.pd-link:hover{text-decoration:underline}',
      '.pd-dot{color:var(--dsw-alias-label-tertiary)}',
      '.pd-fact-block{align-items:flex-start}',
      '.pd-desc{white-space:normal;word-break:normal;color:var(--dsw-alias-label-secondary)}',
      '.pd-note{margin-top:4px;font-size:11px;line-height:17px;color:var(--dsw-alias-state-warn-label)}',
      '.pd-note-inline{margin:0 0 0 8px;display:inline-block;max-width:520px;vertical-align:middle}',
      '.pd-fileacts{display:inline-flex;align-items:center;gap:6px;flex:none}',
      '.pd-fileplan{flex:1 0 100%;margin-top:2px}',
      '.pd-uninstall{display:flex;align-items:center;flex-wrap:wrap;gap:2px}',
      '.pd-install-head{display:flex;align-items:center;gap:8px;flex-wrap:wrap}',
      '.pd-install-label{font-size:12px;color:var(--dsw-alias-label-secondary);flex:none}',
      '.pd-install-input{flex:1 1 260px;max-width:420px}',
      '.pd-cmd{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;word-break:break-all;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l2);border-radius:6px;padding:4px 8px}',
      '.pd-jobbar{display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:8px;background:var(--dsw-alias-bg-secondary,#f5f5f5);font-size:12px;color:var(--dsw-alias-label-secondary,#666)}',
      '.pd-jobbar-cancel{margin-left:auto;border:0;background:transparent;padding:0 4px;font-size:12px;',
      'color:var(--dsw-alias-label-secondary,#666);cursor:pointer}',
      '.pd-jobbar-cancel:hover{color:var(--dsw-alias-label-primary,#111)}',
      // 队列横幅里唯一一条「不等了」的出路。它挨着清空队列，但颜色说的是
      // 警告不是危险：安装本身是用户要的，风险是那个没跑完的会话。
      '.pd-jobbar-force{margin-left:auto;padding:2px 8px;border-radius:6px;',
      'border:1px solid var(--dsw-alias-border-l3);background:var(--dsw-alias-bg-base);',
      'font:inherit;font-size:12px;cursor:pointer;color:var(--dsw-alias-state-warn-label,#8a6d3b)}',
      '.pd-jobbar-force:hover{background:var(--dsw-alias-interactive-bg-hover)}',
      // 点赞入口：和刷新同一排、同一形状，但用一颗星标出它不是操作而是
      // 一条外链。hover 才上金色，免得它在工具栏里抢走注意力。
      '.pd-star{display:inline-flex;align-items:center;gap:4px;text-decoration:none}',
      '.pd-star-mark{color:var(--dsw-alias-label-tertiary,#999);font-size:13px;line-height:1}',
      '.pd-star:hover .pd-star-mark{color:#e8a317}',
      '.pd-toolbar{position:sticky;top:0;z-index:3;display:flex;flex-direction:column;gap:8px;',
      'margin:0 -24px 14px;padding:10px 24px;background:var(--dsw-alias-bg-base);',
      'border-bottom:1px solid var(--dsw-alias-border-l1)}',
      '.pd-bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
      '.pd-bar-label{font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary)}',
      '.pd-sep{width:1px;height:18px;background:var(--dsw-alias-border-l2);margin:0 2px}',
      '.pd-btn{appearance:none;font:inherit;font-size:13px;line-height:20px;padding:5px 12px;border-radius:8px;cursor:pointer;',
      'border:1px solid var(--dsw-alias-border-l3);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}',
      '.pd-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}',
      '.pd-btn:disabled{opacity:.5;cursor:not-allowed}',
      '.pd-btn-sm{display:inline-flex;align-items:center;justify-content:center;',
      'font-size:12px;line-height:16px;min-height:26px;padding:0 10px;border-radius:7px}',
      '.pd-btn-quiet{border-color:transparent;background:transparent;color:var(--dsw-alias-label-secondary)}',
      '.pd-btn-quiet:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}',
      '.pd-btn-primary{border-color:transparent;background:var(--dsw-alias-button-primary-fill);color:var(--dsw-alias-label-primary-foreground)}',
      '.pd-btn-primary:hover:not(:disabled){background:var(--dsw-alias-button-primary-hover)}',
      '.pd-btn-danger:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger);color:var(--dsw-alias-state-error-primary)}',
      '.pd-input{width:200px;max-width:100%;font:inherit;font-size:13px;padding:5px 10px;border-radius:8px;outline:none;',
      'border:1px solid var(--dsw-alias-border-l3);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary)}',
      '.pd-input:focus{border-color:var(--dsw-alias-state-business-primary)}',
      '.pd-stats{display:flex;flex-wrap:wrap;gap:14px;font-size:12px;color:var(--dsw-alias-label-secondary);margin-bottom:4px}',
      '.pd-stats b{font-weight:600;color:var(--dsw-alias-label-primary)}',
      // 外部副本的数量单独放在统计条最右，与开/关分开：它不是开关状态。
      '.pd-stat-ext{margin-left:auto;font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);',
      'border-left:1px solid var(--dsw-alias-border-l2);padding-left:10px;white-space:nowrap}',
      // One grid template shared by the column-head line and every row, so the
      // labels sit exactly over their controls and no row can drift sideways.
      '.pd-group{--pd-cols:12px minmax(0,1fr) 40px 56px 28px 20px;',
      'margin-top:16px;border:1px solid var(--dsw-alias-border-l2);border-radius:10px;',
      'background:var(--dsw-alias-bg-layer-1);overflow:hidden}',
      // Group header: title line, then a column-head line on the row grid.
      '.pd-group-head{display:flex;flex-direction:column;gap:5px;padding:9px 14px 7px;',
      'background:var(--dsw-alias-bg-layer-2);border-bottom:1px solid var(--dsw-alias-border-l2)}',
      '.pd-title-row{display:flex;align-items:center;gap:8px;min-width:0}',
      '.pd-colhead{display:grid;grid-template-columns:var(--pd-cols);gap:10px;align-items:center}',
      '.pd-colhead-label{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);',
      'text-align:center;white-space:nowrap}',
      '.pd-group-head[data-collapsed="true"]{border-bottom:none}',
      '.pd-chevron{appearance:none;border:none;background:transparent;padding:0;cursor:pointer;',
      'color:var(--dsw-alias-label-tertiary);display:inline-flex;align-items:center;justify-content:center;',
      'width:16px;height:16px;transition:transform .15s ease}',
      '.pd-chevron[data-collapsed="true"]{transform:rotate(-90deg)}',
      '.pd-group-title{font-size:13px;font-weight:600;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:40%}',
      '.pd-group-count{font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary)}',
      '.pd-group-note{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);margin-left:2px}',
      // 外部组的说明行是「这里不是你的、也写不进去」这句话的载体，压成最暗的
      // 灰就等于把唯一能看懂的信号藏起来；路径要用可断词收口，窄面板不裁句。
      '.pd-group-external .pd-group-note{color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}',
      // Bulk buttons sit in the name-column cell of the column-head line.
      '.pd-group-bulk{display:flex;align-items:center;gap:8px;min-width:0;overflow-x:auto}',
      '.pd-group-bulk .pd-btn{flex:none}',
      '.pd-group-bulk-sep{width:1px;height:16px;background:var(--dsw-alias-border-l2);margin:0 2px;flex:none}',
      // 别的 agent 的目录：一道细左沿 + 弱色徽章。只借一层视觉区分，不抢主列表。
      '.pd-group-external{border-left:2px solid var(--dsw-alias-border-l2);border-top-left-radius:6px;border-bottom-left-radius:6px}',
      '.pd-badge-external{flex:none;font-size:10px;line-height:16px;padding:0 6px;border-radius:999px;color:var(--dsw-alias-label-tertiary);border:1px solid var(--dsw-alias-border-l2);white-space:nowrap}',
      '.pd-lock{display:inline-flex;align-items:center;justify-content:center;width:100%;height:20px;color:var(--dsw-alias-label-tertiary);cursor:help}',
      // Small inline uninstall button at the end of a plugin row: grey trash
      // icon, turns red on hover / when it is in the click-again confirm state.
      '.pd-row-uninstall{appearance:none;border:none;background:transparent;padding:0;cursor:pointer;',
      'display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:6px;',
      'color:var(--dsw-alias-label-tertiary);flex:none;justify-self:center}',
      '.pd-row-uninstall:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-danger);',
      'color:var(--dsw-alias-state-error-primary)}',
      '.pd-row:hover .pd-row-uninstall{color:var(--dsw-alias-label-secondary)}',
      '.pd-row-uninstall:disabled{opacity:.45;cursor:not-allowed}',
      '.pd-row-uninstall-confirm{color:var(--dsw-alias-state-error-primary);',
      'background:var(--dsw-alias-interactive-bg-hover-danger)}',
      '.pd-confirm{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;',
      'margin:0 0 10px;padding:10px 14px;border:1px solid var(--dsw-alias-border-l3);',
      'border-radius:10px;background:var(--dsw-alias-bg-layer-2)}',
      '.pd-confirm-text{display:flex;flex-direction:column;gap:3px;font-size:12px;line-height:18px}',
      '.pd-confirm-act{display:flex;align-items:center;gap:8px;flex:none}',
      '.pd-item{border-bottom:1px solid var(--dsw-alias-border-l1)}',
      '.pd-item:last-child{border-bottom:none}',
      '.pd-row{display:grid;grid-template-columns:var(--pd-cols);',
      'align-items:center;gap:10px;',
      'padding:7px 14px;cursor:pointer}',
      '.pd-cell{display:flex;align-items:center;min-width:0}',
      '.pd-cell-power,.pd-cell-mode{justify-self:center}',
      // 行最左的状态点：颜色即语义，title 写具体状态文本，失败时整行冒红。
      '.pd-dot-status{width:8px;height:8px;border-radius:50%;flex:none;justify-self:center;',
      'background:var(--dsw-alias-border-l3)}',
      '.pd-dot-running{background:var(--dsw-alias-state-success-primary)}',
      '.pd-dot-loading{background:var(--dsw-alias-state-warn-primary);animation:pd-dot-pulse 1.2s ease-in-out infinite}',
      '.pd-dot-failed{background:var(--dsw-alias-state-error-primary)}',
      '.pd-dot-off{background:var(--dsw-alias-border-l3)}',
      '.pd-dot-readonly{background:transparent;border:1.5px solid var(--dsw-alias-border-l3);box-sizing:border-box}',
      '@keyframes pd-dot-pulse{0%,100%{opacity:1}50%{opacity:.35}}',
      // 失败行整行染一层薄红，不用展开就能看见。
      '.pd-row-failed{background:var(--dsw-alias-state-error-tertiary, rgba(220,60,60,.06))}',
      '.pd-row-failed:hover{background:var(--dsw-alias-interactive-bg-hover-danger)}',
      '.pd-row-problem{background:var(--dsw-alias-interactive-bg-hover-danger)}',
      // 失败 tag 跟在名字后面，比详情里的字段更早进入视野。
      '.pd-tag-fail{font-size:10px;line-height:16px;padding:0 6px;border-radius:6px;white-space:nowrap;',
      'border:1px solid transparent;background:var(--dsw-alias-state-error-tertiary, rgba(220,60,60,.12));',
      'color:var(--dsw-alias-state-error-primary)}',
      '.pd-row:hover{background:var(--dsw-alias-interactive-bg-hover)}',
      '.pd-row-open{background:var(--dsw-alias-interactive-bg-active)}',
      '.pd-version{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);flex:none}',
      '.pd-name-act{flex:none;display:flex;align-items:center;align-self:center;margin-left:2px}',
      '.pd-upbtn-spin{flex:none;margin-right:1px}',
      '.pd-skel-error{display:flex;align-items:center;gap:10px;margin-top:12px;font-size:13px;',
      'color:var(--dsw-alias-state-error-primary)}',
      '.pd-update-note{font-size:12px;color:var(--dsw-alias-label-tertiary);',
      'margin-left:auto}',
      '.pd-spin-live{border-color:var(--dsw-alias-brand-primary) transparent var(--dsw-alias-brand-primary) var(--dsw-alias-brand-primary)}',
      '.pd-upbtn-open{text-decoration:none}',
      '.pd-src{flex:none;font-size:10px;line-height:16px;padding:0 6px;border-radius:6px;white-space:nowrap;',
      'border:1px solid var(--dsw-alias-border-l3);color:var(--dsw-alias-label-tertiary)}',
      '.pd-src-warn{border-color:var(--dsw-alias-state-warn-primary);',
      'color:var(--dsw-alias-state-warn-label);background:var(--dsw-alias-state-warn-tertiary)}',
      '.pd-up-section{margin-top:10px;font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary)}',
      '.pd-up-oob{display:flex;flex-direction:column;gap:2px;margin-top:6px}',
      '.pd-up-oob-row{display:flex;gap:8px;align-items:baseline;font-size:11px;line-height:18px;',
      'color:var(--dsw-alias-label-tertiary)}',
      '.pd-up-oob-row b{font-weight:600;color:var(--dsw-alias-label-secondary)}',
      '.pd-up-oob-row code{font-size:10px;opacity:.85}',
      '.pd-upbtn{display:inline-flex;align-items:center;gap:5px;flex:none;font-family:inherit;',
      'font-size:11px;line-height:16px;padding:1px 7px;border-radius:8px;white-space:nowrap;',
      'font-variant-numeric:tabular-nums;cursor:pointer;',
      'border:1px solid var(--dsw-alias-state-warn-primary);background:var(--dsw-alias-state-warn-tertiary);',
      'color:var(--dsw-alias-state-warn-label)}',
      '.pd-upbtn:hover{background:var(--dsw-alias-state-warn-primary);',
      'color:var(--dsw-alias-label-primary-foreground)}',
      '.pd-upbtn[disabled]{cursor:default;opacity:.45}',
      '.pd-upbtn-arrow{font-size:10px;line-height:16px;opacity:.85}',
      '.pd-upbtn-src{font-size:10px;line-height:16px;opacity:.7;text-transform:lowercase}',
      '.pd-tabs{display:flex;gap:2px;padding:3px;border-radius:11px;background:var(--dsw-alias-bg-layer-2);',
      'border:1px solid var(--dsw-alias-border-l2);flex-wrap:wrap}',
      '.pd-tab{appearance:none;font:inherit;font-size:13px;line-height:20px;padding:3px 12px;border-radius:8px;',
      'border:none;background:transparent;color:var(--dsw-alias-label-secondary);cursor:pointer;',
      'display:inline-flex;align-items:center;gap:6px}',
      '.pd-tab:hover{background:var(--dsw-alias-interactive-bg-hover)}',
      '.pd-tab-on{background:var(--dsw-alias-border-l3);color:var(--dsw-alias-label-primary);font-weight:600;',
      'box-shadow:0 1px 2px rgba(0,0,0,.14)}',
      '.pd-tab-on:hover{background:var(--dsw-alias-border-l3)}',
      '.pd-tab-n{font-size:12px;color:var(--dsw-alias-label-tertiary)}',
      '.pd-tab-on .pd-tab-n{color:inherit;opacity:.7}',
      '.pd-desc-k{font-size:11px;line-height:17px;color:var(--dsw-alias-label-tertiary)}',
      '.pd-row-chev{appearance:none;border:none;padding:0;background:transparent;color:var(--dsw-alias-label-tertiary);',
      'display:flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:6px;',
      'cursor:pointer;transition:transform .15s ease;justify-self:center}',
      '.pd-row-chev[data-collapsed="true"]{transform:rotate(-90deg)}',
      '.pd-row-chev:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-secondary)}',
      '.pd-detail{display:flex;flex-direction:column;gap:2px;padding:2px 14px 10px;background:var(--dsw-alias-bg-layer-1)}',
      '.pd-fact{display:grid;grid-template-columns:104px minmax(0,1fr);gap:10px;font-size:11px;line-height:17px}',
      '.pd-fact-k{color:var(--dsw-alias-label-tertiary)}',
      '.pd-fact-v{color:var(--dsw-alias-label-secondary);word-break:break-all}',
      '.pd-name{display:flex;align-items:baseline;gap:8px;min-width:0}',
      '.pd-name-main{font-size:13px;line-height:19px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:0 1 auto}',
      '.pd-name-main.pd-name-fixed{flex:none}',
      '.pd-name-sub{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);white-space:nowrap;',
      'overflow:hidden;text-overflow:ellipsis;flex:0 1 auto;min-width:0}',
      '.pd-tags{display:flex;gap:4px;flex:0 0 auto;align-items:center}',
      '.pd-tag{font-size:10px;line-height:16px;padding:0 6px;border-radius:6px;white-space:nowrap;',
      'border:1px solid var(--dsw-alias-border-l3);color:var(--dsw-alias-label-tertiary)}',
      '.pd-tag-err{border-color:transparent;background:var(--dsw-alias-state-warn-tertiary);color:var(--dsw-alias-state-error-primary)}',
      '.pd-tag-warn{border-color:transparent;background:var(--dsw-alias-state-warn-tertiary);color:var(--dsw-alias-state-warn-label)}',
      '.pd-tag-busy{display:inline-flex;align-items:center;gap:5px}',
      '.pd-spin{display:inline-block;width:9px;height:9px;box-sizing:border-box;border-radius:50%;',
      'border:1.5px solid var(--dsw-alias-state-warn-label);border-top-color:transparent;',
      'animation:pd-spin .7s linear infinite}',
      '@keyframes pd-spin{to{transform:rotate(360deg)}}',
      '.pd-switch{position:relative;appearance:none;border:none;padding:0;width:36px;height:20px;border-radius:999px;cursor:pointer;',
      'background:var(--dsw-alias-border-l4);transition:background .15s ease}',
      '.pd-switch-on{background:var(--dsw-alias-state-success-primary)}',
      '.pd-switch:disabled{opacity:.45;cursor:not-allowed}',
      '.pd-knob{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;',
      'background:var(--dsw-alias-label-primary-foreground);transition:transform .15s ease}',
      '.pd-switch-on .pd-knob{transform:translateX(16px)}',
      // A 10px ring built from two stacked circles: a faint full circle plus a
      // bright arc rotating on top. Using an explicit base ring avoids the
      // "broken smile" look a single top-bordered circle has at this size.
      '.pd-switch-wait{display:inline-flex;align-items:center;justify-content:center;',
      'cursor:progress;transition:background .15s ease;--pd-ink:var(--dsw-alias-label-primary)}',
      '.pd-switch-wait.pd-switch-on{--pd-ink:var(--dsw-alias-label-primary-foreground)}',
      '.pd-ring{position:relative;width:10px;height:10px;box-sizing:border-box}',
      '.pd-ring-base{position:absolute;inset:0;box-sizing:border-box;border-radius:50%;',
      'border:1.5px solid var(--pd-ink);opacity:.22}',
      '.pd-ring-arc{position:absolute;inset:0;box-sizing:border-box;border-radius:50%;',
      'border:1.5px solid transparent;border-top-color:var(--pd-ink);',
      'animation:pd-ring .7s linear infinite}',
      '@keyframes pd-ring{to{transform:rotate(360deg)}}',
      '.pd-mode{appearance:none;border:1px solid var(--dsw-alias-border-l3);background:transparent;border-radius:6px;',
      'font:inherit;font-size:11px;line-height:16px;min-width:46px;height:22px;padding:0 6px;cursor:pointer;white-space:nowrap;',
      'display:inline-flex;align-items:center;justify-content:center;',
      'color:var(--dsw-alias-label-tertiary)}',
      '.pd-mode:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}',
      '.pd-mode:disabled{opacity:.5;cursor:not-allowed}',
      '.pd-mode-auto{border-color:transparent;background:var(--dsw-alias-border-l3);color:var(--dsw-alias-label-primary)}',
      '.pd-mode-auto:hover:not(:disabled){background:var(--dsw-alias-border-l3)}',
      '.pd-seg{display:inline-flex;border:1px solid var(--dsw-alias-border-l3);border-radius:8px;overflow:hidden}',
      '.pd-seg-item{appearance:none;border:none;background:transparent;font:inherit;font-size:12px;line-height:18px;padding:3px 10px;cursor:pointer;',
      'color:var(--dsw-alias-label-tertiary)}',
      '.pd-seg-item:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}',
      '.pd-seg-item:disabled{opacity:.5;cursor:not-allowed}',
      '.pd-seg-on{background:var(--dsw-alias-state-business-primary);color:var(--dsw-alias-label-primary-foreground)}',
      '.pd-empty{padding:28px;text-align:center;font-size:13px;color:var(--dsw-alias-label-tertiary)}',
      '.pd-toast{display:flex;gap:8px;font-size:12px;line-height:18px;padding:8px 12px;border-radius:8px;',
      'border:1px solid var(--dsw-alias-border-l3);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary)}',
      '.pd-toast-ok{color:var(--dsw-alias-state-success-primary)}',
      '.pd-toast-busy{display:flex;align-items:center;gap:8px;color:var(--dsw-alias-label-secondary)}',
      '.pd-toast-warn{color:var(--dsw-alias-state-warn-primary)}',
      '.pd-toast-err{color:var(--dsw-alias-state-error-primary)}',
      '.pd-foot{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);word-break:break-all;margin-top:14px}',
      '.pd-updates{display:flex;flex-direction:column;gap:8px;padding:2px 0}',
      '.pd-update-bar{display:flex;align-items:center;gap:10px;flex-wrap:wrap}',
      '.pd-hint{font-size:12px;line-height:16px;color:var(--dsw-alias-label-tertiary)}',
      // 名单一行一个插件：左边身份（名字 + 范围/来源），右边状态（版本变化）。
      // 勾上的整行实心、没勾的压暗，扫一眼就知道谁会跟着一键更新走。
      // 名单：一行一个插件。左边是身份（名字 + 范围/来源），右边是状态
      // （版本变化，或「已是最新」）。勾上的实心、没勾的压暗，扫一眼就知道
      // 谁跟着一键更新走。
      '.pd-roster{display:flex;flex-direction:column;gap:2px;margin-top:4px}',
      '.pd-install-head{padding-bottom:10px;margin-bottom:12px;border-bottom:1px solid var(--dsw-alias-border-l2)}',
      '.pd-update-row{display:flex;align-items:center;gap:12px;min-height:38px;padding:0 12px;border-radius:8px;',
      'cursor:pointer;transition:background .12s ease}',
      '.pd-update-row:hover{background:var(--dsw-alias-interactive-bg-hover)}',
      '.pd-update-row-off{opacity:.5}',
      '.pd-update-row-off:hover{opacity:.75}',
      '.pd-update-row-on{background:var(--dsw-alias-bg-layer-2)}',
      '.pd-update-row-on:hover{background:var(--dsw-alias-interactive-bg-hover)}',
      '.pd-update-row-busy{background:var(--dsw-alias-interactive-bg-hover);cursor:default}',
      '.pd-update-main{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:1px;overflow:hidden}',
      '.pd-update-line{display:flex;align-items:baseline;gap:8px;min-width:0;max-width:100%}',
      '.pd-update-sub{min-width:0;max-width:100%;font-size:11px;line-height:15px;color:var(--dsw-alias-label-tertiary);',
      'overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.pd-update-tag{flex:none;font-size:10px;line-height:16px;padding:0 5px;border-radius:5px;',
      'border:1px solid var(--dsw-alias-border-l3);color:var(--dsw-alias-brand-primary)}',
      '.pd-update-name{min-width:0;font-size:13px;line-height:20px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;',
      'color:var(--dsw-alias-label-primary)}',
      '.pd-update-row-on .pd-update-name{font-weight:600}',
      '.pd-update-spec{flex:none;font-family:inherit;font-size:10px;line-height:16px;padding:0 5px;border-radius:5px;',
      'border:1px solid var(--dsw-alias-border-l3);color:var(--dsw-alias-label-tertiary);white-space:nowrap}',
      '.pd-update-orphan{border-style:dashed}',
      '.pd-update-src{font-size:10px;line-height:16px;padding:0 5px;border-radius:5px;',
      'background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-tertiary)}',
      '.pd-update-ver{flex:none;display:inline-flex;align-items:baseline;gap:6px;font-size:12px;line-height:18px;',
      'font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary);white-space:nowrap}',
      '.pd-update-ver-idle{color:var(--dsw-alias-label-tertiary);font-size:11px}',
      '.pd-update-ver-bad{color:var(--dsw-alias-state-error-primary);font-size:11px}',
      '.pd-update-ver-warn{color:var(--dsw-alias-state-warn-primary);font-size:11px}',
      '.pd-update-ver-unchecked{color:var(--dsw-alias-state-idle-primary);font-size:11px;font-style:italic}',
      '.pd-update-now{color:var(--dsw-alias-label-tertiary);font-size:11px}',
      '.pd-update-row-bad{background:var(--dsw-alias-interactive-bg-hover-danger)}',
      '.pd-jobbar-restart{background:var(--dsw-alias-interactive-bg-hover-danger)}',
      '.pd-update-from{color:var(--dsw-alias-label-tertiary)}',
      '.pd-update-arrow{color:var(--dsw-alias-border-l4)}',
      '.pd-update-to{font-weight:600;color:var(--dsw-alias-brand-primary)}',
      '.pd-update-busy{flex:none;margin-left:2px;',
      'border-color:var(--dsw-alias-brand-primary) transparent var(--dsw-alias-brand-primary) var(--dsw-alias-brand-primary)}',
      // 汇总条：「参与一键更新 12 / 33」+ 全选 / 全不选
      // 汇总条：一行字 + 右边两个小按钮，底部一条极淡的分隔线。
      '.pd-roster-bar{display:flex;align-items:center;gap:10px;padding:4px 12px 8px;flex-wrap:wrap;',
      'border-bottom:1px solid var(--dsw-alias-border-l2);margin:2px 0 6px}',
      '.pd-roster-count{font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary);',
      'font-variant-numeric:tabular-nums}',
      '.pd-roster-count b{font-weight:600;color:var(--dsw-alias-label-primary)}',
      '.pd-roster-act{margin-left:auto;display:inline-flex;gap:6px}',
      '.pd-roster-act .pd-btn{font-size:11px;line-height:16px;min-height:22px;padding:0 8px}',
      '.pd-check{flex:none;width:15px;height:15px;margin:0;accent-color:var(--dsw-alias-state-business-primary);cursor:pointer}',
      '.pd-update-log{padding:10px 12px;border-radius:9px;font-size:12px;line-height:18px;background:var(--dsw-alias-bg-layer-2)}',
      '.pd-update-log-ok{border:1px solid var(--dsw-alias-state-success-primary)}',
      '.pd-update-log-bad{border:1px solid var(--dsw-alias-state-error-primary)}',
      '.pd-update-list{margin-top:6px;display:flex;flex-direction:column;gap:2px}',
      '.pd-update-item{font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary)}',
      '.pd-update-log-out{margin-top:6px;padding-top:6px;border-top:1px solid var(--dsw-alias-border-l3);font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary);white-space:pre-wrap;word-break:break-all;max-height:140px;overflow:auto}',
    ].join('');

    const React = require('react');
    const h = React.createElement;

    const PANEL_ID = 'plugin-rack';
    const API = '/api/dsh-plugin-rack';
    const NS = 'plugin-rack';
    // 仓库地址是按钮唯一的去处。写成常量而不是从 host 取：它是这个面板
    // 自己的身份，不随安装位置或版本变化。
    const REPO_URL = 'https://github.com/LZM-P/dsh-plugin-rack';
    async function request(path, body, options) {
      const timeoutMs =
        options && typeof options.timeoutMs === 'number' ? options.timeoutMs : DEFAULT_TIMEOUT_MS;
      const init =
        body === undefined
          ? { method: 'GET', headers: { accept: 'application/json' } }
          : {
              method: 'POST',
              headers: {
                'content-type': 'application/json',
                accept: 'application/json',
                // 和宿主端的写操作闸门配对：面板自己永远带这个头，所以即使
                // 某个环境下浏览器没发 Origin / Sec-Fetch-Site 也照样放行。
                'x-dsh-plugin-rack': '1',
              },
              body: JSON.stringify(body),
            };
      // Without this a stuck Host call pins busy/pending forever and the only
      // way out is reloading the page.
      const controller = new AbortController();
      init.signal = controller.signal;
      const timer = setTimeout(() => controller.abort(), timeoutMs);
      let response;
      try {
        response = await fetch(API + path, init);
      } catch (error) {
        void error;
        throw new Error(controller.signal.aborted ? 'timeout' : 'unreachable');
      } finally {
        clearTimeout(timer);
      }
      let data = null;
      try {
        data = await response.json();
      } catch (error) {
        void error;
        data = null;
      }
      // 服务端失败时常常带着细节（回滚那段 pnpm 输出在 data.failed.output 里），
      // 之前只取 message 就抛，于是「为什么失败」的信息到不了界面。把整个 data
      // 挂到 error 上，调用方要用就有。
      if (!response.ok || data === null || data.ok !== true) {
        const message =
          (data && data.message) || (response.ok ? 'malformed response' : response.status + ' ' + response.statusText);
        const error = new Error(message);
        if (data !== null && typeof data === 'object') error.data = data;
        throw error;
      }
      return data;
    }

    // 技能页的数据与开关都来自本插件自己的宿主半边
    // （/api/dsh-plugin-rack/skills），不经过任何第三方插件：扫描、
    // frontmatter 解析、同名优先级、开关存储全在 lib/skills.js。
    // 技能页的数据和开关都来自本插件自己的宿主半边（/api/dsh-plugin-rack/skills），
    // 不经过任何第三方插件：扫描、frontmatter 解析、开关存储都在 lib/skills.js。
    const SKILLS_SNAPSHOT_KEY = 'plugin-rack:skills-snapshot';
    const SKILLS_FETCHED_KEY = 'plugin-rack:skills-fetched-at';
    // 面板关掉再打开会重建组件，ref 就丢了；这两个戳存在 localStorage 里，
    // 跨挂载也认「本会话已经扫过 / 已经预取过」。
    function readStamp(key) {
      try {
        const raw = window.localStorage.getItem(key);
        return raw === null ? 0 : Number(raw) || 0;
      } catch (failure) {
        void failure;
        return 0;
      }
    }
    function writeStamp(key, value) {
      try {
        window.localStorage.setItem(key, String(value));
      } catch (failure) {
        void failure;
      }
    }
    // 一次扫描结果在 10 分钟内算新鲜：面板反复开关不该每次都重扫。
    const SKILLS_FRESH_MS = 10 * 60 * 1000;

    function SidebarIcon(props) {
      const size = props && typeof props.size === 'number' ? props.size : 18;
      return h(
        'svg',
        { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', 'aria-hidden': true },
        h('rect', {
          x: 2.5,
          y: 3.5,
          width: 19,
          height: 17,
          rx: 3.5,
          stroke: 'currentColor',
          strokeWidth: 1.6,
        }),
        h('rect', { x: 6, y: 7.6, width: 7, height: 2, rx: 1, fill: 'currentColor' }),
        h('rect', { x: 6, y: 14.4, width: 7, height: 2, rx: 1, fill: 'currentColor' }),
        h('rect', { x: 15, y: 6.8, width: 5, height: 3.6, rx: 1.8, fill: 'currentColor' }),
        h('rect', { x: 15, y: 13.6, width: 5, height: 3.6, rx: 1.8, fill: 'currentColor', opacity: 0.35 }),
      );
    }

    function PowerSwitch(props) {
      // While the host unloads and loads the plugin the switch keeps its track
      // and shows a thin ring spinning in the middle. The ring uses the track's
      // own contrast (dark on the grey track, white on the green one), so it
      // stays legible in both states instead of glowing an unrelated colour.
      if (props.pending === true) {
        return h(
          'span',
          {
            className: 'pd-switch pd-switch-wait' + (props.checked ? ' pd-switch-on' : ''),
            role: 'status',
            'aria-label': props.label,
          },
          h(
            'span',
            { className: 'pd-ring' },
            h('span', { className: 'pd-ring-base' }),
            h('span', { className: 'pd-ring-arc' }),
          ),
        );
      }
      return h(
        'button',
        {
          type: 'button',
          role: 'switch',
          'aria-checked': props.checked,
          'aria-label': props.label,
          disabled: props.disabled,
          className: 'pd-switch' + (props.checked ? ' pd-switch-on' : ''),
          onClick: () => props.onChange(!props.checked),
        },
        h('span', { className: 'pd-knob' }),
      );
    }

    function ModeControl(props) {
      const t = props.t;
      return h(
        'button',
        {
          type: 'button',
          role: 'switch',
          'aria-checked': props.auto,
          'aria-label': t('colMode') + ': ' + (props.auto ? t('modeAuto') : t('modeManual')),
          disabled: props.disabled,
          className: 'pd-mode' + (props.auto ? ' pd-mode-auto' : ''),
          onClick: () => props.onChange(!props.auto),
        },
        props.auto ? t('modeAuto') : t('modeManual'),
      );
    }

    function makeDashboard(ctx) {
      function useLocale() {
        const [locale, setLocale] = React.useState(() => pickLocale());
        const setLang = React.useCallback((next) => {
          try {
            window.localStorage.setItem(LANG_KEY, next);
          } catch (error) {
            void error;
          }
          setLocale(next);
        }, []);
        return [locale, setLang];
      }

      function Dashboard() {
        const [locale, setLang] = useLocale();
        const t = React.useMemo(() => translator(locale), [locale]);

        const [data, setData] = React.useState(null);
        const [error, setError] = React.useState(null);
        const [busy, setBusy] = React.useState(false);
        const [pending, setPending] = React.useState({});
        const [bulkJob, setBulkRun] = React.useState(null);
        const [toast, setToast] = React.useState(null);
        const [filter, setFilter] = React.useState('all');
        const [query, setQuery] = React.useState('');
        const [tab, setTab] = React.useState('plugins');
        // 「技能」是另一页而不是页签：view 决定整个面板画插件页还是技能页。
        const [view, setView] = React.useState('plugins');
        const [collapsed, setCollapsed] = React.useState({ 'plugins': false, 'core': true, 'core-off': true, 'failed': false });
        const [expanded, setExpanded] = React.useState({});
        const [details, setDetails] = React.useState({});
        const [updates, setUpdates] = React.useState(null);

        const [updatesBusy, setUpdatesBusy] = React.useState('');
        // 「这次一键更新装哪些」始终由勾选（自动名单）+ 有新版推导出来，
        // 不再单独存一份临时勾选；ref 只是把它交给 useCallback 里的旧闭包。
        const candidatesRef = React.useRef([]);
        const [updateLog, setUpdateLog] = React.useState(null);
        const [extras, setExtras] = React.useState(null);
        const [extrasBusy, setExtrasBusy] = React.useState('');
        const [logText, setLogText] = React.useState(null);
        const [removable, setRemovable] = React.useState(null);
        const [removableError, setRemovableError] = React.useState('');
        const [confirmUninstall, setConfirmUninstall] = React.useState('');
        const [installSpec, setInstallSpec] = React.useState('');
        const [installBusy, setInstallBusy] = React.useState('');
        const [installInfo, setInstallInfo] = React.useState(null);
        const [installLog, setInstallLog] = React.useState(null);
        const [bulkAsk, setBulkAsk] = React.useState(null);
        // 后台更新任务：更新由宿主执行，面板关掉之后它还在跑。回到这里时把
        // 进度、以及「跑完了没、成没成」接回来，而不是让人去翻日志。
        const [job, setJob] = React.useState(null);
        // 已经下好、只等会话空闲就会自己装上的那些更新。
        const [queued, setQueued] = React.useState([]);
        // 队列的原始条目。名字列表只够按钮比对，「为什么还没装」写在条目里
        // （blockedAt / attempts），横幅需要它才不会一直只说「已排队」。
        const [queuedRaw, setQueuedRaw] = React.useState([]);
        const queuedWait = queueWaitNote(queuedRaw, formatWait);
        // 技能页签：列表与开关都来自 skills-manager 的 /state 快照；
        // 数据来自本站自己的 /skills 路由；出错只可能是宿主没回答。
        const [skillsData, setSkillsData] = React.useState(null);
        const [skillsError, setSkillsError] = React.useState(null);
        const [skillsLoading, setSkillsLoading] = React.useState(false);
        const [skillsQuery, setSkillsQuery] = React.useState('');
        const [skillsFilter, setSkillsFilter] = React.useState('all');

        // 展开过的行，详情只取一次并缓存；但列表一刷新（装了一个、卸了一个、
        // 升级了一个），缓存里那份的版本号与描述就全过时了，所以 load() 会把缓存
        // 整份清掉，还展开着的行由下面的 effect 重新取一次。
        const detailBusy = React.useRef({});

        const fetchDetail = React.useCallback(async (row) => {
          if (detailBusy.current[row.entryId] === true) return;
          detailBusy.current[row.entryId] = true;
          setDetails((prev) => ({ ...prev, [row.entryId]: { status: 'loading' } }));
          try {
            const answer = await request('/detail?entryId=' + encodeURIComponent(row.entryId));
            setDetails((prev) => ({ ...prev, [row.entryId]: { status: 'ready', data: answer } }));
          } catch (error) {
            setDetails((prev) => ({
              ...prev,
              [row.entryId]: {
                status: 'error',
                message: String(error && error.message ? error.message : error),
              },
            }));
          } finally {
            delete detailBusy.current[row.entryId];
          }
        }, []);

        const openDetail = React.useCallback(
          (row) => {
            const next = expanded[row.entryId] !== true;
            setExpanded((prev) => ({ ...prev, [row.entryId]: next }));
            if (next) fetchDetail(row);
          },
          [expanded, fetchDetail],
        );

        const load = React.useCallback(async () => {
          try {
            const next = await request('/state');
            setData(next);
            setError(null);
            // 上面那份列表变了，之前缓存的详情就可能全是旧的。
            setDetails({});
            // 留一份给下一次打开面板：listPlugins() 是宿主服务的固有成本，
            // 两百多个条目每次都要问一遍，快照能让那一秒不再空着。
            try {
              window.localStorage.setItem(SNAPSHOT_KEY, JSON.stringify(next));
            } catch (failure) {
              // 存不下（配额满、隐私模式）就算了，下次照样等那一秒。
              void failure;
            }
            // 返回新快照：调用方要拿它和「操作成功应有的样子」比对，判断一次
            // 失败是不是假失败。返回 undefined 会让那个判断在拿 null 判空之后
            // 直接读到 undefined.rows。
            return next;
          } catch (failure) {
            setError(failure instanceof Error ? failure.message : String(failure));
            return null;
          }
        }, []);

        React.useEffect(() => {
          // 先把上一次的快照画出来，再在后台取新的：首屏不用等那 1 秒。
          // 只认和自己结构对得上的快照（rows 是数组），坏数据宁可不用。
          try {
            const saved = window.localStorage.getItem(SNAPSHOT_KEY);
            if (saved !== null && saved !== '') {
              const parsed = JSON.parse(saved);
              if (parsed !== null && typeof parsed === 'object' && Array.isArray(parsed.rows)) {
                setData(parsed);
              }
            }
          } catch (failure) {
            void failure;
          }
          load();
        }, [load]);

        const loadSkills = React.useCallback(async (quiet) => {
          if (quiet !== true) setSkillsLoading(true);
          try {
            const snap = await request('/skills', undefined, { timeoutMs: SKILL_SCAN_TIMEOUT_MS });
            setSkillsData(snap);
            setSkillsError(null);
            writeStamp(SKILLS_FETCHED_KEY, Date.now());
            try {
              window.localStorage.setItem(SKILLS_SNAPSHOT_KEY, JSON.stringify(snap));
            } catch (failure) {
              // 存不下（配额满、隐私模式）就算了，下次照样要扫一遍。
              void failure;
            }
          } catch (failure) {
            setSkillsError(failure instanceof Error ? failure : new Error(String(failure)));
            if (quiet !== true) setSkillsData(null);
          } finally {
            setSkillsLoading(false);
          }
        }, []);

        const toggleSkill = React.useCallback(
          async (root, skill, next) => {
            const key = 'skill:' + root.key + '/' + skill.name;
            if (pending[key] === true) return;
            setPending((prev) => ({ ...prev, [key]: true }));
            try {
              const snap = await request(
                '/skills/toggle',
                { name: skill.name, enabled: next },
                { timeoutMs: SKILL_SCAN_TIMEOUT_MS },
              );
              setSkillsData(snap);
              setSkillsError(null);
              setToast({
                kind: 'ok',
                text: t(next ? 'skillEnabled' : 'skillDisabled') + ' · ' + skill.name,
              });
            } catch (failure) {
              setToast({
                kind: 'err',
                text:
                  t('skillToggleFailed') +
                  ' · ' +
                  String(failure && failure.message ? failure.message : failure),
              });
            } finally {
              setPending((prev) => {
                const nextMap = { ...prev };
                delete nextMap[key];
                return nextMap;
              });
            }
          },
          [pending, t],
        );

        // 只在技能页真正被打开时才问 manager 要 /state：它要扫遍本机所有
        // agent 技能根，实测 2 秒上下，不该每次开面板都付这份钱（这也是插件页
        // 一直秒开的原因）。
        // 打开时先画上一次的扫描结果，再在后台重扫：有缓存时列表立刻出现，
        // 没有缓存（第一次用）才显示「加载中」。重扫失败保留旧列表 + 一条提示。
        // 同一会话内反复切页不重扫，要重扫点顶栏刷新。
        // skillsFetched：本会话是否已经发过请求（预取也算），避免预取完再打开
        // 又扫第二遍。skillsLoading 只在技能页显示成「加载中」，插件页不受影响，
        // 所以预取走非静默路径：用户在预取途中打开技能页能看见真实的加载态。
        const skillsFetched = React.useRef(false);
        const skillsPrefetched = React.useRef(false);
        React.useEffect(() => {
          if (view !== 'plugins' || skillsPrefetched.current) return;
          skillsPrefetched.current = true;
          // 最近 10 分钟内扫过就不必再预热，省掉一次全盘读。
          if (Date.now() - readStamp(SKILLS_FETCHED_KEY) < SKILLS_FRESH_MS) return;
          const run = () => {
            if (skillsFetched.current) return;
            skillsFetched.current = true;
            void loadSkills();
          };
          const timer = setTimeout(run, 1200);
          return () => clearTimeout(timer);
        }, [view, loadSkills]);
        React.useEffect(() => {
          if (view !== 'skills') return;
          let hadCache = false;
          if (skillsData === null) {
            try {
              const saved = window.localStorage.getItem(SKILLS_SNAPSHOT_KEY);
              if (saved !== null && saved !== '') {
                const parsed = JSON.parse(saved);
                if (parsed !== null && typeof parsed === 'object' && Array.isArray(parsed.roots)) {
                  setSkillsData(parsed);
                  hadCache = true;
                }
              }
            } catch (failure) {
              void failure;
            }
          }
          if (skillsFetched.current) return;
          // 只有手里已经有缓存时，才算「刚扫过，不必再扫」；没缓存就必须扫，
          // 否则技能页会停在「加载中」上。
          if (hadCache && Date.now() - readStamp(SKILLS_FETCHED_KEY) < SKILLS_FRESH_MS) return;
          skillsFetched.current = true;
          void loadSkills(hadCache);
        }, [view, skillsData, loadSkills]);

        // load() 清掉了详情缓存，把仍然展开着的行重新取一遍，别让它们停在空白上。
        // 依赖里带上 details，是为了在“缓存被清空”的那一次渲染后立刻补回来。
        React.useEffect(() => {
          if (data === null) return;
          for (const entryId of Object.keys(expanded)) {
            if (expanded[entryId] !== true) continue;
            if (details[entryId] !== undefined) continue;
            const row = data.rows.find((candidate) => candidate.entryId === entryId);
            if (row !== undefined) fetchDetail(row);
          }
        }, [expanded, details, data, fetchDetail]);

        // 两份名单，两件事：
        //   roster       —— 「自动/手动」，一键开启/关闭作用的范围
        //   updateRoster —— 「参与一键更新」，更新页的勾选
        // 以前它们共用一份，于是在更新页勾一下，主列表的自动/手动徽章也跟着变，
        // 而这两个意思本来就不一样。
        const roster = data && Array.isArray(data.roster) ? data.roster : [];
        const updateRoster =
          data && Array.isArray(data.updateRoster)
            ? data.updateRoster
            : // 老宿主没有这份名单：退回共用 roster 的旧行为，总比全空好。
              roster;
        const isAuto = (row) => row.patchId !== null && roster.indexOf(row.patchId) >= 0;
        const isWatched = (row) => row.patchId !== null && updateRoster.indexOf(row.patchId) >= 0;
        // /updates 的行只带包名，名单按 patchId 存，中间得有一张对照表。
        const patchIdOf = new Map();
        if (data !== null && Array.isArray(data.rows)) {
          for (const row of data.rows) {
            if (typeof row.name === 'string' && row.patchId !== null && row.patchId !== undefined) {
              patchIdOf.set(row.name, row.patchId);
            }
          }
        }
        const inWatched = (name) => {
          const id = patchIdOf.get(name);
          return id === undefined ? true : updateRoster.indexOf(id) >= 0;
        };

        const run = React.useCallback(
          async (label, optimistic, call, key) => {
            if (key === undefined) setBusy(true);
            else setPending((prev) => ({ ...prev, [key]: true }));
            setToast(null);
            // 记下「操作成功的话，列表应该长成什么样」。catch 里拿它判断这次
            // 失败是不是假失败：宿主重载配置会重置连接，但改动已经生效了。
            //
            // 用当前这次渲染里的 data 直接算，不靠 setData 的 updater 被调用的
            // 时机——updater 是 React 之后才跑的，在它里面赋值等于赌调度顺序。
            let expected = null;
            if (optimistic) {
              if (data !== null) expected = optimistic(data);
              setData((prev) => (prev === null ? prev : optimistic(prev)));
            }
            try {
              const next = await call();
              if (next !== null && typeof next === 'object' && next.patch === true) {
                setData((prev) => {
                  if (prev === null) return prev;
                  return {
                    ...prev,
                    rows: prev.rows.map((candidate) =>
                      candidate.entryId === next.row.entryId ? next.row : candidate,
                    ),
                    roster: next.roster,
                  };
                });
                const outcome = next.result;
                if (outcome && outcome.notice !== undefined) {
                  setToast({ kind: 'warn', text: outcome.notice });
                } else if (outcome && outcome.ok === false) {
                  setToast({ kind: 'err', text: label + ': ' + (outcome.message ?? 'failed') });
                }
              } else {
                setData(next);
              }
              return next;
            } catch (failure) {
              // 关掉/打开一个插件会让宿主重载配置，连接被重置是常见的正常收尾，
              // 操作其实已经生效了。先自愈再判断：如果重新读回来的状态和乐观更新
              // 预测的一致，就别弹红错——用户实测过「明明成功了却报 unreachable」。
              const message = failure instanceof Error ? failure.message : String(failure);
              const healed = await load();
              const verdict = failureOutcome(message, expected, healed);
              if (verdict.kind === 'warn') {
                setToast({ kind: 'warn', text: label + ': ' + t(verdict.reason) });
              } else if (verdict.kind === 'err') {
                setToast({ kind: 'err', text: label + ': ' + verdict.text });
              }
              // verdict.kind === null：状态已经对上了，静默收尾。
              return null;
            } finally {
              if (key === undefined) setBusy(false);
              else
                setPending((prev) => {
                  const next = { ...prev };
                  delete next[key];
                  return next;
                });
            }
          },
          // data 进了依赖：run 现在要读当前快照来算乐观预期，依赖数组不带上
          // 它会一直闭包到第一次渲染时那份（通常是 null），导致判断永远跳过。
          [load, data],
        );

        const togglePower = (row) =>
          run(
            row.name,
            (prev) => ({
              ...prev,
              rows: prev.rows.map((candidate) =>
                candidate.entryId === row.entryId ? { ...candidate, enabled: !row.enabled } : candidate,
              ),
            }),
            () => request('/plugin', { entryId: row.entryId, enabled: !row.enabled }),
            row.entryId,
          );

        const checkUpdates = React.useCallback(async (quiet) => {
          if (updatesBusy !== '') return;
          setUpdatesBusy('check');
          try {
            const next = await request('/updates');
            setUpdates(next);
            // 「其他安装方式」那一栏已经去掉，file / github / tarball 的更新
            // 信息统一并进这一个列表。它们不能走 POST /updates（那里只认精确
            // 版本锁定的依赖），所以勾选时记下每个包属于哪条通道。
            let extrasNext = null;
            try {
              extrasNext = await request('/extras');
              setExtras(extrasNext);
            } catch {
              // 拿不到 extras 不影响精确版本的那些包。
              extrasNext = null;
            }
            setUpdateLog(null);
          } catch (error) {
            // 进面板时那一次自动检查失败不弹提示，免得一打开就报错。
            if (quiet !== true) {
              setToast({ kind: 'error', text: t('updateFailed') + ' · ' + String(error && error.message) });
            }
          } finally {
            setUpdatesBusy('');
          }
        }, [updatesBusy, t]);

        // `force` is passed only from a control the user pressed with the intent
        // "install now, do not wait for the sessions to go idle". Everything else
        // keeps waiting, because rewriting node_modules under a live turn can leave
        // that turn holding half-old modules.
        const applyUpdates = React.useCallback(async (explicitNames, force) => {
          if (updatesBusy !== '') return;
        // 「一键更新」作用于：勾上（自动名单）且有新版的行。勾选本身就是设置，
          // 落在 state.json 的 auto 里，所以这里没有临时勾选状态——关掉面板再打开，
          // 勾还是那几个。放进 ref 是因为 useCallback 只建一次，直接闭包会抓住
          // 第一次渲染的空名单。
          const names = Array.isArray(explicitNames) ? explicitNames : candidatesRef.current;
          if (names.length === 0) {
            // 空勾选以前是静默 return：按钮点了没反应，看着像坏了。这里说清
            // 楚为什么没动——多半是这些行都被标成手动了。
            setToast({ kind: 'warn', text: t('bulkNote') });
            return;
          }
          setUpdatesBusy('apply');
          setUpdateLog(null);
          try {
            // 勾选的包分两条通道：精确版本锁定的走 POST /updates（一次 pnpm 装完），
            // 本地压缩包 / github / 压缩包地址走 POST /extras（逐个下载校验）。
            const plan = partitionTargets(names, extras !== null && Array.isArray(extras.rows) ? extras.rows : []);
            // 每一条渠道各自 try/catch：request() 在 ok !== true 时抛错，如果不接住，
            // 一个包失败会让后面的渠道一个都不跑，前面已成功的也拿不到报告。
            const results = [];
            if (plan.npm.length > 0) {
              // Built here so the channel keeps one statement, and so the only
              // difference between a normal run and a forced one is this body.
              const npmBody = force === true ? { names: plan.npm, force: true } : { names: plan.npm };
              try {
                // A registry download per package; the host serializes them under one
                // maintenance hold, so this can legitimately outlive the default budget.
                results.push(await request('/updates', npmBody, { timeoutMs: WRITE_TIMEOUT_MS }));
              } catch (error) {
                results.push(failureEntry(error, plan.npm.join(', ')));
              }
            }
            for (const item of plan.extras) {
              try {
                const next = await request(
                  '/extras',
                  { name: item.name, action: item.action },
                  { timeoutMs: WRITE_TIMEOUT_MS },
                );
                results.push({ name: item.name, ...next });
              } catch (error) {
                results.push(failureEntry(error, item.name));
              }
            }
            const merged = mergeUpdateReport(results, (n, total) => t('updatePartial', { n, total }));
            if (merged === undefined) {
              // 勾到的全是软链包之类的「没有升级这回事」的行：不编造报告。
              setToast({ kind: 'warn', text: t('updateNothing') });
              return;
            }
            setUpdateLog(merged);
            // 全部成功才重新拉一遍：有失败时保留刚才那份报告，别立刻把它冲掉。
            if (merged.ok === true) {
              await load();
              await checkUpdates();
            }
          } catch (error) {
            // 兜底：流水线之外真有东西抛了，也要给用户一句话，并且不把按钮卡死。
            setUpdateLog({ ok: false, message: String(error && error.message) });
          } finally {
            // 不管走哪条路径都要清掉 —— 之前把这一步写在末尾，一旦中间抛错
            // （比如 load() 改成会抛之后）按钮就永远停在「更新中」。
            setUpdatesBusy('');
          }
        }, [updatesBusy, extras, load, checkUpdates, t]);

        const viewLog = React.useCallback(async () => {
          if (logText !== null) {
            setLogText(null);
            return;
          }
          try {
            const next = await request('/updatelog');
            setLogText({ path: next.path, text: next.text });
          } catch (error) {
            setLogText({ path: '', text: null, error: String(error && error.message) });
          }
        }, [logText]);

        // Opening the 更新 page with nothing loaded yet is a dead end unless the
        // panel checks on its own; a registry round trip is cheap and read-only.
        // 列表行里要显示「有新版」角标，所以进面板就查一次（只读、便宜）；失败静默。
        React.useEffect(() => {
          if (updates !== null || updatesBusy !== '') return;
          checkUpdates(true);
        }, [updates, updatesBusy, checkUpdates]);

        const checkExtras = React.useCallback(async (quiet) => {
          if (extrasBusy !== '') return;
          setExtrasBusy('check');
          try {
            setExtras(await request('/extras'));
          } catch (error) {
            // 进面板那一次自动检查失败时静默，别一打开就弹错。
            if (quiet !== true) setExtras({ ok: false, message: String(error && error.message) });
          } finally {
            setExtrasBusy('');
          }
        }, [extrasBusy]);


        // 行里那个「v旧 ➡ v新 来源」小按钮：点一下就把这一个包更新掉，不用去「更新」页。
        // npm 精确版本包走 /updates，其他安装方式（github / 压缩包）走 /extras。
        // 这里刻意不走 run()：那个函数会把返回值当成整份快照塞进 data，而这两个接口
        // 返回的是更新结果对象，塞进去整块就废了。
        const applyOne = React.useCallback(
          async (row, info) => {
            if (updatesBusy !== '' || extrasBusy !== '') return;
            // 用独立的 pending 键：更新不该让开关（绿色按钮）跟着转，
            // 转圈的应该是被点击的那个黄色按钮自己。
            const key = 'update:' + row.entryId;
            setPending((prev) => ({ ...prev, [key]: true }));
            setToast(null);
            try {
              const next =
                info.action === 'npm'
                  ? await request('/updates', { names: [row.name] }, { timeoutMs: WRITE_TIMEOUT_MS })
                  : await request('/extras', { name: row.name, action: info.action }, { timeoutMs: WRITE_TIMEOUT_MS });
              if (next.ok === true && next.queued === true) {
                // 排队成功 ≠ 已更新：宿主会在会话空闲后自动装，这里如实说「已排队」。
                setToast({ kind: 'ok', text: t('updateQueued') + ' · ' + row.name + ' · ' + t('queueHint') });
              } else if (next.ok === true && next.unchanged === true) {
                // 已经最新是成功的空操作，不该报「已更新」也不该报错。
                setToast({ kind: 'ok', text: String(next.message ?? t('updateNothing')) });
              } else if (next.ok === true) {
                setToast({ kind: 'ok', text: t('updateDone') + ' · ' + row.name });
                await load();
                await checkUpdates(true);
                await checkExtras(true);
              } else if (next.waiting === true) {
                setToast({ kind: 'warn', text: String(next.message ?? t('updateWait')) });
              } else {
                setToast({
                  kind: 'err',
                  text: t('updateFailed') + ' · ' + row.name + ' · ' + String(next.message ?? ''),
                });
              }
            } catch (error) {
              setToast({ kind: 'err', text: t('updateFailed') + ' · ' + String(error && error.message) });
            } finally {
              setPending((prev) => {
                const done = { ...prev };
                delete done[key];
                return done;
              });
            }
          },
          [updatesBusy, extrasBusy, load, checkUpdates, checkExtras, t],
        );

        // 同一时间只能有一个 pnpm 在跑（同一个目录里并发装包会互相踩），所以
        // 「一次装一个」是硬约束。挡人的方式改成排队：点第二个不报错、不装作
        // 没看见，把条目交给宿主的持久队列（POST /queue/add）。
        //
        // 队列的真源是宿主的 queue.json：pumpQueue 每 10s 检查空闲后自动装，
        // 面板只负责显示与清空。以前队列只存在浏览器内存里，刷新页面就丢，
        // 之前那个「空闲后逐个发车」的 effect 与宿主的 pump 是两条重复通路，
        // 两边会抢同一个互斥区，这里删掉，统一交给宿主。
        const enqueueUpdate = React.useCallback(
          async (name, action) => {
            const clean = typeof name === 'string' ? name : '';
            if (clean === '') return;
            const isNpm = action === 'npm';
            try {
              await request(
                '/queue/add',
                isNpm ? { names: [clean] } : { name: clean, action: action || 'file-upgrade' },
              );
              setQueued((prev) => (prev.indexOf(clean) >= 0 ? prev : [...prev, clean]));
              setToast({ kind: 'ok', text: t('updateQueued') + ' · ' + clean });
            } catch (error) {
              setToast({
                kind: 'err',
                text: t('updateFailed') + ' · ' + clean + ' · ' + String(error && error.message),
              });
            }
          },
          [t],
        );

        // 全选 / 全不选：一次请求改完整份名单，不再发 N 个单行请求。
        const setRosterAll = React.useCallback(
          async (names, auto) => {
            if (updatesBusy !== '' || typeof request !== 'function') return;
            setUpdatesBusy('roster');
            try {
              await request('/roster', { mode: 'names', names, auto });
              await load();
            } catch (error) {
              setToast({ kind: 'err', text: String(error && error.message) });
            } finally {
              setUpdatesBusy('');
            }
          },
          [updatesBusy, load],
        );


        // 「可卸载」名单由宿主给：只有 removable === true 且真挂在 profile 上的包才在里面。
        // 核心组件和面板自己会被服务端直接挡掉，这里只是决定要不要显示按钮。
        const checkRemovable = React.useCallback(async () => {
          try {
            const next = await request('/removable');
            setRemovable(Array.isArray(next.rows) ? next.rows.map((item) => item.name) : []);
            setRemovableError('');
          } catch (error) {
            // 拿不到名单时**不能**把它设成空数组：那会让每一行的「卸载」按钮
            // 无声消失，而且 removable 不再是 null，那个「只取一次」的 effect
            // 再也不会重试 —— 这个功能就永远没了。保持 null，把原因留给人看。
            setRemovableError(String(error && error.message ? error.message : error));
          }
        }, []);

        React.useEffect(() => {
          if (removable !== null) return;
          checkRemovable();
        }, [removable, checkRemovable]);

        // 卸载不可逆，所以做成「第一下变成确认、第二下才真卸」。
        // 刻意不用浏览器原生 confirm —— 面板里弹原生框很丑，也容易被拦。
        const applyUninstall = React.useCallback(
          async (row) => {
            if (confirmUninstall !== row.entryId) {
              setConfirmUninstall(row.entryId);
              return;
            }
            setConfirmUninstall('');
            const key = 'uninstall:' + row.entryId;
            setPending((prev) => ({ ...prev, [key]: true }));
            setToast(null);
            try {
              const next = await request('/uninstall', { name: row.name }, { timeoutMs: WRITE_TIMEOUT_MS });
              if (next.ok === true) {
                setToast({ kind: 'ok', text: t('uninstallDone') + ' · ' + row.name });
                setExpanded((prev) => ({ ...prev, [row.entryId]: false }));
                await load();
                await checkRemovable();
                // 卸掉一个包会改变整份依赖图谱，所以顺手把更新/其他安装方式也重查一遍，
                // 不然列表里会留着上一个包的版本角标。
                await checkUpdates(true);
                await checkExtras(true);
              } else {
                setToast({
                  kind: 'err',
                  text:
                    t('uninstallFailed') +
                    ' · ' +
                    row.name +
                    ' · ' +
                    String(next.message ?? ''),
                });
              }
            } catch (error) {
              setToast({
                kind: 'err',
                text: t('uninstallFailed') + ' · ' + String(error && error.message),
              });
            } finally {
              setPending((prev) => {
                const done = { ...prev };
                delete done[key];
                return done;
              });
            }
          },
          [confirmUninstall, load, checkRemovable, checkUpdates, checkExtras, t],
        );

        // 「检查」只调宿主的 inspect，绝不动任何文件；「安装」才真的装。
        const inspectInstall = React.useCallback(async () => {
          const spec = installSpec.trim();
          if (spec === '' || installBusy !== '') return;
          setInstallBusy('check');
          setInstallInfo(null);
          setInstallLog(null);
          try {
            const next = await request('/inspect?spec=' + encodeURIComponent(spec));
            const found = next.inspection;
            if (next.ok === true && found !== null && typeof found === 'object' && found.status === 'accepted') {
              setInstallInfo({ ok: true, data: found });
            } else {
              setInstallInfo({
                ok: false,
                problem: found !== null && typeof found === 'object' ? String(found.problem ?? '') : '',
                message: String(
                  (found !== null && typeof found === 'object' ? found.reason : '') ?? next.message ?? '',
                ),
              });
            }
          } catch (error) {
            setInstallInfo({ ok: false, problem: '', message: String(error && error.message) });
          } finally {
            setInstallBusy('');
          }
        }, [installSpec, installBusy]);

        const runInstall = React.useCallback(async () => {
          const spec = installSpec.trim();
          if (spec === '' || installBusy !== '') return;
          setInstallBusy('install');
          setInstallLog(null);
          try {
            const next = await request('/install', { spec }, { timeoutMs: WRITE_TIMEOUT_MS });
            setInstallLog({ ok: next.ok === true, data: next });
            if (next.ok === true) {
              const conflictCount = Array.isArray(next.conflicts) ? next.conflicts.length : 0;
              if (conflictCount > 0) {
                setToast({
                  kind: 'warn',
                  text:
                    t('installDone') + ' · ' + spec + ' · ' +
                    t('installConflicts', { n: conflictCount }),
                });
              } else {
                setToast({ kind: 'ok', text: t('installDone') + ' · ' + spec });
              }
              setInstallSpec('');
              setInstallInfo(null);
              await load();
              await checkRemovable();
              // 新装的包也要立刻出现在更新列表里（它可能本来就落后于上游）。
              await checkUpdates(true);
              await checkExtras(true);
            } else if (next.stage === 'build-approval') {
              setToast({ kind: 'warn', text: t('installBuild') });
            }
          } catch (error) {
            setInstallLog({ ok: false, data: { message: String(error && error.message) } });
          } finally {
            setInstallBusy('');
          }
        }, [installSpec, installBusy, load, checkRemovable, checkUpdates, checkExtras, t]);

        // 列表行里也要标出「其他安装方式」那几个包有没有新版，所以同样进面板就查一次。
        React.useEffect(() => {
          if (extras !== null || extrasBusy !== '') return;
          checkExtras(true);
        }, [extras, extrasBusy, checkExtras]);

        const setAuto = (row, auto) =>
          run(
            row.name,
            null,
            () => request('/plugin', { entryId: row.entryId, auto }),
            row.entryId,
          );

        // 更新页的勾选：走 /plugin 的 update 字段，不动 auto。
        const setWatched = (row, update) =>
          run(
            row.name,
            null,
            () => request('/plugin', { entryId: row.entryId, update }),
            row.entryId,
          );

        const setGroupAuto = (scope, auto) =>
          run(scope, null, () => request('/roster', { mode: 'group', scope, auto }));

        const bulk = async (enabled, scope, count, save) => {
          const total = typeof count === 'number' ? count : roster.length;
          if (total === 0) {
            setToast({ kind: 'warn', text: t('rosterEmpty') });
            return;
          }
          // Two-step confirmation drawn inside the panel: a native dialog would
          // cover the list the user is deciding about, and it cannot explain
          // what the run will actually touch.
          setBulkAsk({ enabled, scope, total, save: save === true });
        };

        const doBulk = async (ask) => {
          if (ask === null) return;
          setBulkAsk(null);
          const { enabled, scope, save } = ask;
          let accepted;
          try {
            accepted = await request('/bulk', {
              enabled,
              scope: typeof scope === 'string' ? scope : '',
              save: save === true,
              // 用户刚才在确认框里看到的数字。服务端按它做上限校验：真要动的
              // 行数和这个数不一致就整批拒绝，而不是「显示 0 个、关掉 32 个」。
              expect: ask.total,
            });
          } catch (failure) {
            setToast({ kind: 'err', text: String(failure && failure.message ? failure.message : failure) });
            return;
          }

          const notes = [];
          if (accepted.unchanged > 0) notes.push(t('withUnchanged', { n: accepted.unchanged }));
          if (accepted.guarded > 0) notes.push(t('withGuarded', { n: accepted.guarded }));

          if (accepted.total === 0) {
            // Nothing to do: say so instead of polling a job that never started.
            setToast({ kind: 'ok', text: [t('nothingToDo')].concat(notes).join(' · ') });
            return;
          }

          if (accepted.saved === true) {
            // `save` only writes the profile file; there is no background run
            // to poll and nothing changes until the next restart.
            setToast({ kind: 'ok', text: [t('saveApplied')].concat(notes).join(' · ') });
            await load();
            return;
          }

          // The Host answers immediately and works through the rows behind this
          // panel; /state carries the progress while it runs.
          setBulkRun({ enabled: accepted.enabled, total: accepted.total, finished: 0, failed: 0, notes: notes });
          await load();
        };

        const bulkRun = data && data.bulk && data.bulk.running === true ? data.bulk : null;
        const running = bulkRun !== null;
        // 后台更新任务是否在跑。跟上面的 running（批量启用/禁用的轮次）不是
        // 一回事：那两个按钮各管各的，混用会让一边的状态锁住另一边。
        const jobRunning = job !== null && job.running === true;
        const settled = data && data.bulk && data.bulk.running === false ? data.bulk : null;

        // Poll only while the Host says it is working. `bulkJob` marks that a run
        // was accepted but /state has not confirmed it yet, so the first tick
        // cannot be missed; it is cleared as soon as a run settles.
        const waiting = bulkJob !== null && data !== null;
        React.useEffect(() => {
          if (!running && !waiting) return undefined;
          const timer = setInterval(() => {
            load();
          }, 1200);
          return () => clearInterval(timer);
        }, [running, waiting, load]);

        // 失败行不会自己消失：插件热修复后 phase 会从 failed 回到 active，
        // 不轮询就永远停在红标上。但只有在真出过失败时才轮，平时不打扰服务端。
        const hasFailed = data !== null && Array.isArray(data.rows) && data.rows.some((row) => row.phase === 'failed');
        React.useEffect(() => {
          if (!hasFailed) return undefined;
          const timer = setInterval(() => {
            load();
          }, 5000);
          return () => clearInterval(timer);
        }, [hasFailed, load]);

        // 宿主的后台任务（POST /updates、POST /extras）。这个轮询常驻：面板被
        // 关掉时更新的结局没人接，重新打开只能靠它补一次，顺便把列表演一遍。
        const seenJob = React.useRef(null);
        React.useEffect(() => {
          let alive = true;
          const tick = async () => {
            try {
              const answer = await request('/job');
              if (!alive) return;
              const current = answer.job === undefined ? null : answer.job;
              setJob(current);
              // 宿主队列是对象数组（{kind,names}/{kind,name}），行内按钮和横幅
              // 都按包名比对，必须先归一化，否则永远匹配不上、还渲染 [object Object]。
              setQueued(queueNames(answer.queue));
              setQueuedRaw(Array.isArray(answer.queue) ? answer.queue : []);
              if (current === null || current.finishedAt === null) return;
              if (seenJob.current === null) {
                try {
                  seenJob.current = window.localStorage.getItem(JOB_SEEN_KEY) || '';
                } catch (error) {
                  void error;
                  seenJob.current = '';
                }
              }
              if (seenJob.current === current.id) return;
              seenJob.current = current.id;
              try {
                window.localStorage.setItem(JOB_SEEN_KEY, current.id);
              } catch (error) {
                void error;
              }
              // 只报十分钟内结束的那次：几周前的旧结果不该在打开面板时冒出来。
              const age = Date.now() - Date.parse(current.finishedAt);
              if (Number.isFinite(age) && age > 10 * 60 * 1000) return;
              if (current.ok === true && current.unchanged === true) {
                // A run that found nothing to install is not a failure either:
                // the host says why (a linked package has no registry version)
                // and the panel repeats that instead of inventing a problem.
                const why = typeof current.message === 'string' && current.message.length > 0 ? ': ' + current.message : '';
                setToast({ kind: 'ok', text: t('jobNothing') + why });
              } else if (current.ok === true) {
                setToast({ kind: 'ok', text: t('jobDone') });
              } else if (current.interrupted === true) {
                setToast({ kind: 'warn', text: t('jobInterrupted') });
              } else {
                const detail = typeof current.message === 'string' && current.message.length > 0 ? ': ' + current.message : '';
                setToast({ kind: 'warn', text: t('jobFailed') + detail });
              }
              // pnpm 返回并不等于 node_modules 已经写完：立刻重查会读到
              // 安装前的版本号，生成 current === latest 的空更新行（面板上
              // 表现成 `v0.4.20 ➡ v0.4.20`）。先刷一次别让界面停住，再隔
              // 几秒补一次，让版本读数落在安装真正完成之后。
              checkUpdates(true);
              load();
              for (const delay of [3000, 8000]) {
                setTimeout(() => {
                  if (!alive) return;
                  checkUpdates(true);
                  load();
                }, delay);
              }
            } catch (error) {
              // 宿主正在重启时这里会失败，下一跳再试。
              void error;
            }
          };
          tick();
          const timer = setInterval(tick, 5000);
          return () => {
            alive = false;
            clearInterval(timer);
          };
        }, [t, load, checkUpdates]);

        // 下载卡住时用户得能自己踩刹车，不然这条横幅会一直转到宿主超时。
        const cancelJob = async () => {
          try {
            await request('/job', { action: 'cancel' });
          } catch (error) {
            setToast({ kind: 'warn', text: error instanceof Error ? error.message : String(error) });
          }
        };

        // Report the settled run once, then drop the local marker.
        const settledKey = settled === null ? null : settled.finished + '/' + settled.total + '/' + settled.failed;
        React.useEffect(() => {
          if (settled === null || bulkJob === null) return;
          const parts = [];
          if (settled.failed > 0) parts.push(t('withFailures', { n: settled.failed }));
          else parts.push(t('done') + ' · ' + (settled.total - settled.failed) + '/' + settled.total);
          if (settled.unchanged > 0) parts.push(t('withUnchanged', { n: settled.unchanged }));
          if (settled.guarded > 0) parts.push(t('withGuarded', { n: settled.guarded }));
          setToast({ kind: settled.failed > 0 ? 'warn' : 'ok', text: parts.join(' · ') });
          setBulkRun(null);
        }, [settledKey, bulkJob]);

        if (error !== null) {
          const unreachable = error === 'unreachable';
          return h(
            'div',
            { className: 'pd-root' },
            h('style', { dangerouslySetInnerHTML: { __html: CSS } }),
            h('div', { className: 'pd-title' }, t('title')),
            h('div', { className: 'pd-toast pd-toast-err' }, t('loadFailed') + ': ' + (unreachable ? t('hostMissing') : error)),
            h(
              'div',
              { className: 'pd-bar' },
              h(
                'button',
                { type: 'button', className: 'pd-btn', onClick: load, title: t('refreshHint') },
                t('refresh'),
              ),
            ),
          );
        }

        if (data === null) {
          // 首屏不放占位：上一次的快照会先画出来（见上面的 SNAPSHOT_KEY），
          // 真的什么都没有时就是空着，比一个会闪一下的骨架屏干净。
          // 只有取数失败才需要说话——那时候用户得知道为什么是空的。
          if (error === null) return null;
          return h(
            'div',
            { className: 'pd-root' },
            h('style', { dangerouslySetInnerHTML: { __html: CSS } }),
            h(
              'div',
              { className: 'pd-inner' },
              h('div', { className: 'pd-title' }, t('title')),
              h(
                'div',
                { className: 'pd-skel-error' },
                h('span', null, error),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'pd-btn pd-btn-sm',
                    onClick: () => load(),
                  },
                  t('refresh'),
                ),
              ),
            ),
          );
        }

        const needle = query.trim().toLowerCase();
        const matches = (row) => {
          if (needle.length === 0) return true;
          // patchId 进搜索词：像 cc-safety-net 这种 moduleName 是一条 file:// 路径、
          // 包名要靠 patchId 才认得出来的行，用户凭包名也得能搜到。
          // description 也进：有人记得「余额挂件」但不记得包名。
          const haystack = (
            row.name +
            ' ' +
            row.moduleName +
            ' ' +
            row.entryId +
            ' ' +
            (row.patchId === null || row.patchId === undefined ? '' : row.patchId) +
            ' ' +
            (row.description === null || row.description === undefined ? '' : row.description)
          ).toLowerCase();
          return haystack.indexOf(needle) >= 0;
        };
        const stateOk = (row) => {
          if (filter === 'enabled') return row.enabled;
          if (filter === 'disabled') return !row.enabled;
          if (filter === 'auto') return isAuto(row);
          return true;
        };
        const byName = (a, b) => a.name.localeCompare(b.name);

        // 已安装 = 装上了，不论它现在能不能跑。把有问题的行从主列表藏起来，
        // 等于让用户以为它没装：dsh-ops 就是这么「搜不到」的。问题用行内标签
        // 和整行标色表达，行本身留在原地。
        const isPlugin = (row) => !row.official;
        const isCore = (row) => row.official;
        const isFailed = (row) => problemKind(row) !== null;

        const pageRows = (key) =>
          key === 'updates'
            ? []
            : key === 'core'
              ? data.rows.filter(isCore)
              : key === 'failed'
                ? data.rows.filter(isFailed)
                : data.rows.filter(isPlugin);

        const pages = [
          { key: 'plugins', title: t('tabPlugins') },
          { key: 'core', title: t('tabCore') },
          { key: 'failed', title: t('tabFailed') },
          // 徽标和「全部更新 (N)」同一个口径：一键更新只动勾选过的行，所以
          // 徽标也只数这些，否则会出现「更新 13」而按钮写「(12)」。未勾选的
          // 可更新行仍在更新页的名单里可见（未勾选 + 版本变化）。
          {
            key: 'updates',
            title: t('tabUpdates'),
            badge: updates === null && extras === null ? null : updatableTotal(updates, extras, inWatched),
          },
        ].map((page) => ({ ...page, rows: pageRows(page.key) }));

        const current = pages.find((page) => page.key === tab) || pages[0];

        const makeGroup = (key, title, scope, rows, options) => ({
          key: key,
          title: title,
          scope: scope,
          rows: rows.filter((row) => matches(row) && stateOk(row)).sort(byName),
          showBulk: !options || options.showBulk !== false,
        });

        // The core page splits in two: tools the harness still runs, and tools a
        // bundle (dsh-ops' hideOfficialTools) has switched off on purpose. The
        // second set looks alarming in a flat list, so it folds away by default.
        const groups =
          current.key === 'core'
            ? [
                makeGroup(current.key, current.title, 'core', current.rows.filter((row) => row.enabled)),
                makeGroup(
                  current.key + '-off',
                  t('groupCoreHidden'),
                  'core',
                  current.rows.filter((row) => !row.enabled),
                  { showBulk: false },
                ),
              ].filter((group) => group.rows.length > 0)
            : [
                makeGroup(
                  current.key,
                  current.title,
                  current.key === 'plugins' ? 'installed' : current.key,
                  current.rows,
                ),
              ].filter((group) => group.rows.length > 0);

        const visibleCount = groups.reduce((sum, group) => sum + group.rows.length, 0);

        const counts = { total: current.rows.length, auto: 0, on: 0, off: 0 };
        for (const row of current.rows) {
          if (row.enabled) counts.on += 1;
          else counts.off += 1;
          if (isAuto(row)) counts.auto += 1;
        }

        const statItem = (key, content) =>
          h(
            'button',
            {
              type: 'button',
              className: 'pd-stat' + (filter === key ? ' pd-stat-on' : ''),
              'aria-pressed': filter === key,
              onClick: () => setFilter(filter === key ? 'all' : key),
            },
            content,
          );

        // 有新版就直接标在行里（开关左边那一列），不用专门去「更新」页看。
        // 两个来源都算上：「检查更新」的精确版本包（npm），和「其他安装方式」里查到新版的包。
        // 每一项记 { label, source, action }：label 是箭头后面显示的版本，source 是
        // 「从哪儿下的」（npm / github / npmmirror…），action 决定点一下走哪个接口。
        // 注意：这里**刻意不用 useMemo**——组件在 data===null 时会提前 return，
        // 任何 hook 放到那之后，都会让两次渲染的 hook 数量不一致，整块直接崩掉。
        // 数据只有几十条，直接算就好。
        const sourceOf = (spec) => {
          const text = typeof spec === 'string' ? spec : '';
          const matched = /^https?:\/\/([^/]+)/.exec(text);
          if (matched === null) return 'tarball';
          const host = matched[1].toLowerCase();
          if (host.indexOf('npmmirror') >= 0) return 'npmmirror';
          if (host.indexOf('npmjs') >= 0) return 'npm';
          if (host.indexOf('github') >= 0 || host.indexOf('codeload') >= 0) return 'github';
          return host;
        };
        // 每一行的「这东西是怎么装的」也要在主页面看得到，所以同一份数据里
        // 再收一张「名字 → 来源」表：精确版本的是 npm，其他按 extras 报上来的
        // kind 分（github / 压缩包域名 / 本地文件包 / 本地软链）。
        const srcLabelOf = (item) => {
          if (item.kind === 'github') return 'github';
          if (item.kind === 'tarball') return sourceOf(item.spec);
          if (item.kind === 'file') return t('srcLocalFile');
          if (item.kind === 'link') return t('srcLocalLink');
          return t('srcOther');
        };
        const srcOf = new Map();
        const updateOf = new Map();
        if (updates !== null && Array.isArray(updates.rows)) {
          for (const item of updates.rows) {
            if (typeof item.name !== 'string') continue;
            srcOf.set(item.name, 'npm');
            if (item.hasUpdate === true && typeof item.latest === 'string') {
              updateOf.set(item.name, {
                label: 'v' + item.latest,
                source: 'npm',
                action: 'npm',
                // 当前装的是哪一版：badgeOf 用它挡掉 current === latest 的空更新。
                from: typeof item.current === 'string' ? 'v' + item.current : '',
                spec: typeof item.spec === 'string' ? item.spec : '',
                ranged: item.kind !== 'exact',
              });
            } else if (item.outOfRange === true && typeof item.latest === 'string') {
              // 服务端已经判定这个新版本不满足 package.json 里写的范围，
              // 批量更新也不会动它。主列表仍然要让人看见「有新版但不升」，
              // 否则用户只会觉得「检查更新坏了」。
              updateOf.set(item.name, {
                label: 'v' + item.latest,
                source: 'npm',
                action: 'npm',
                outOfRange: true,
                spec: typeof item.spec === 'string' ? item.spec : '',
              });
            }
          }
        }
        if (extras !== null && Array.isArray(extras.rows)) {
          for (const item of extras.rows) {
            if (typeof item.name !== 'string') continue;
            srcOf.set(item.name, srcLabelOf(item));
            if (item.hasUpdate !== true) continue;
            const head = item.head;
            const release = item.latestRelease;
            if (item.kind === 'github' && head !== null && typeof head === 'object' && typeof head.sha === 'string') {
              updateOf.set(item.name, { label: head.sha.slice(0, 7), source: 'github', action: 'repull' });
            } else if (item.kind === 'tarball' && typeof item.npmLatest === 'string') {
              updateOf.set(item.name, {
                label: 'v' + item.npmLatest,
                source: sourceOf(item.spec),
                action: 'pin',
                from: typeof item.current === 'string' ? 'v' + item.current : '',
              });
            } else if (
              item.kind === 'file' &&
              release !== null &&
              typeof release === 'object' &&
              typeof release.version === 'string'
            ) {
              // 本地压缩包走 /extras 的 file-upgrade：下载官方附件、核对 sha256、
              // 替换 vendor 里的文件再重装，失败会整块回滚，所以这里可以一键。
              updateOf.set(item.name, {
                label: 'v' + release.version,
                source: 'github',
                action: 'file-upgrade',
                from: typeof item.current === 'string' ? 'v' + item.current : '',
              });
            }
          }
        }

        const rowNode = (row) => {
          const auto = isAuto(row);
          const locked = !row.manageable;
          const selfLocked = row.self === true;
          const isOpen = expanded[row.entryId] === true;
          const detail = details[row.entryId] || {};
          const pkg = detail.data && detail.data.package ? detail.data.package : null;
          const desc = row.description || (pkg === null ? null : pkg.description);
          const tags = [];
          if (row.self) tags.push(h('span', { key: 'self', className: 'pd-tag' }, t('selfTag')));
          // 「已关闭」只看开关本身。以前用 composed === false 推断，而版本不
          // 兼容的包 composed 也是 false、开关却是开着的，同一行于是同时写着
          // 「已关闭」和一个绿色的开——用户一眼就看出这是错的。
          if (row.enabled === false) {
            tags.push(h('span', { key: 'offline', className: 'pd-tag pd-tag-warn' }, t('offlineTag')));
          }
          if (locked) {
            tags.push(
              h(
                'span',
                { key: 'locked', className: 'pd-tag' },
                t('readOnly') + ' · ' + t(row.readOnlyReason === 'management-required' ? 'rawManagement' : 'rawUnaddressable'),
              ),
            );
          }
          // The switch already spins while this row is switching, so a tag here
          // would be a second loading indicator for one action. One is enough.
          if (row.phase === 'failed') {
            tags.push(h('span', { key: 'failed', className: 'pd-tag pd-tag-err' }, t('failed')));
          } else if (row.phase === 'pending' || row.phase === 'loading') {
            tags.push(h('span', { key: 'loading', className: 'pd-tag pd-tag-warn' }, t('loading')));
          }
          // 问题行不只在「问题」页里存在：主列表的行如果带着 problem（版本不
          // 兼容、包文件缺失），开关旁边必须有一枚标签说明它为什么不工作。
          if (row.problem) {
            tags.push(
              h(
                'span',
                { key: 'problem', className: 'pd-tag pd-tag-err', title: row.diagnostic || undefined },
                t(problemLabelKey(row.problem)),
              ),
            );
          }
          // The raw entry id (`include:genui`) is an internal handle, not
          // something a user needs in the list. Only a real diagnostic or a
          // short Chinese label is worth showing here.
          const subtitle = row.diagnostic || row.description || null;
          const facts = [
            [t('dModule'), row.moduleName],
            [t('dEntry'), row.entryId],
            [t('dPatch'), row.patchId || '—'],
            [
              t('dPhase'),
              row.phase === 'failed'
                ? t('phaseFailed')
                : row.phase === 'pending' || row.phase === 'loading'
                  ? t('phaseLoading')
                  : row.enabled
                    ? t('phaseActive')
                    : t('phaseOff'),
            ],
            [t('dMode'), auto ? t('dModeAuto') : t('dModeManual')],
            [t('dOfficial'), row.official ? t('yes') : t('no')],
            [t('dManageable'), row.manageable ? t('yes') : t('no')],
          ];
          if (row.problem) facts.push([t('dProblem'), t(problemLabelKey(row.problem))]);
          if (row.readOnlyReason) {
            facts.push([
              t('dReason'),
              row.readOnlyReason === 'management-required' ? t('reasonManagement') : t('reasonUnaddressable'),
            ]);
          }
          if (row.diagnostic) facts.push([t('dDiagnostic'), row.diagnostic]);
          if (pkg) {
            if (pkg.version) facts.push([t('dVersion'), pkg.version]);
            if (pkg.license) facts.push([t('dLicense'), pkg.license]);
            if (pkg.author) facts.push([t('dAuthor'), pkg.author]);
            if (pkg.dir) facts.push([t('dDir'), pkg.dir]);
            if (Array.isArray(pkg.dependencies) && pkg.dependencies.length > 0) {
              facts.push([t('dDeps'), pkg.dependencies.join(', ')]);
            }
          }

          const links = [];
          // 仓库、npm 主页、作者主页都列出来；同一个地址只出现一次。
          const seenHref = new Set();
          const addLink = (label, href) => {
            if (typeof href !== 'string' || href === '') return;
            if (seenHref.has(href)) return;
            seenHref.add(href);
            links.push({ label, href });
          };
          if (pkg) {
            addLink('GitHub', pkg.github);
            addLink('npm', pkg.npmUrl);
            addLink(t('homepage'), pkg.homepage);
          }

          return h(
            'div',
            { className: 'pd-item', key: row.entryId },
            h(
              'div',
              {
                className:
                  'pd-row' +
                  (isOpen ? ' pd-row-open' : '') +
                  // 有问题的行整条标色：一眼扫过去就能看出哪几个不工作，
                  // 不必逐个读标签。fiber 失败原本就是这么标的，现在
                  // 版本不兼容、包体缺失也走同一条路。
                  (problemKind(row) !== null ? ' pd-row-failed pd-row-problem' : ''),
                onClick: () => {
                  openDetail(row);
                },
              },
              (() => {
                // 状态点：颜色即语义，title 写一句话说明，失败的行已经被整行染红。
                const failed = row.phase === 'failed';
                const loading = row.phase === 'pending' || row.phase === 'loading';
                const state = failed
                  ? 'failed'
                  : loading
                    ? 'loading'
                    : locked
                      ? 'readonly'
                      : row.enabled
                        ? 'running'
                        : 'off';
                const label =
                  state === 'failed'
                    ? t('phaseFailed')
                    : state === 'loading'
                      ? t('phaseLoading')
                      : state === 'readonly'
                        ? t('readOnly')
                        : state === 'running'
                          ? t('phaseActive')
                          : t('phaseOff');
                return h('span', {
                  className: 'pd-dot-status pd-dot-' + state,
                  title: label,
                  'aria-label': label,
                });
              })(),
              h(
                'div',
                { className: 'pd-name' },
                h('div', { className: 'pd-name-main', title: row.moduleName }, row.name),
                row.version ? h('span', { className: 'pd-version' }, 'v' + row.version) : null,
                subtitle === null
                  ? null
                  : h('div', { className: 'pd-name-sub', title: subtitle }, subtitle),
                tags.length > 0 ? h('div', { className: 'pd-tags' }, tags) : null,
              h(
                'div',
                { className: 'pd-name-act', onClick: (event) => event.stopPropagation() },
                (() => {
                  const info = updateOf.get(row.name);
                  const badge = badgeOf(info, srcOf.get(row.name));
                  if (badge.kind === 'none') return null;
                  if (badge.kind === 'src') return h('span', { className: 'pd-src' }, badge.label);
                  const updating =
                    pending['update:' + row.entryId] === true ||
                    (job !== null &&
                      job.running === true &&
                      Array.isArray(job.installing) &&
                      job.installing.indexOf(row.name) >= 0);
                  if (badge.kind === 'outOfRange') {
                    // 有新版、但不在 package.json 声明的范围内：这里不能给按钮，
                    // 点了也不会升，只会让人以为按钮失灵。
                    return h(
                      'span',
                      {
                        className: 'pd-src pd-src-warn',
                        title: t('updateOutOfRangeHint', { v: badge.label, spec: badge.spec }),
                      },
                      t('updateOutOfRange'),
                    );
                  }
                  const inQueue = queued.indexOf(row.name) >= 0;
                  const parts = [
                    updating || inQueue ? h('span', { key: 'spin', className: 'pd-spin pd-upbtn-spin' }) : null,
                    'v' + (row.version ?? '?'),
                    h('span', { key: 'arrow', className: 'pd-upbtn-arrow' }, '➡'),
                    info.label,
                    h('span', { key: 'src', className: 'pd-upbtn-src' }, info.source),
                  ];
                  const label =
                    t('updateNow') + '（' + info.source + '）：v' + (row.version ?? '?') + ' → ' + info.label;
                  const mustQueue = busy || jobRunning || updatesBusy !== '' || extrasBusy !== '';
                  return h(
                    'button',
                    {
                      type: 'button',
                      className: 'pd-upbtn' + (inQueue ? ' pd-upbtn-queued' : ''),
                      // 只有这一行自己在装、或它已经在队列里时才禁用。别的行照旧
                      // 可点：点了进队列，而不是被一起灰掉。
                      disabled: updating || pending[row.entryId] === true || inQueue,
                      title: mustQueue ? label + '\n' + t('queueHint') : label,
                      onClick: () => {
                        if (mustQueue) enqueueUpdate(row.name, info.action);
                        else applyOne(row, info);
                      },
                    },
                    parts,
                  );
                })(),
              ),
              ),
              h(
                'div',
                {
                  className: 'pd-cell pd-cell-power',
                  onClick: (event) => event.stopPropagation(),
                  title: selfLocked ? t('selfLocked') : row.composed === false ? t('offlineHint') : undefined,
                },
                h(PowerSwitch, {
                  checked: row.enabled,
                  pending: pending[row.entryId] === true,
                  disabled: locked || selfLocked || pending[row.entryId] === true,
                  label: row.name + ' — ' + t('colPower'),
                  onChange: () => togglePower(row),
                }),
              ),
              h(
                'div',
                { className: 'pd-cell pd-cell-mode', onClick: (event) => event.stopPropagation() },
                h(ModeControl, {
                  auto: auto,
                  disabled: locked || pending[row.entryId] === true,
                  t: t,
                  onChange: (next) => setAuto(row, next),
                }),
              ),
              // 行尾卸载入口：一个垃圾桶图标，平时灰色、hover 变红；
              // 复用 applyUninstall 的「点一下变确认、再点才真卸」两步流程。
              // 只有宿主说 removable 的行才有图标；其余行渲染一个空占位，
              // 占住同一列，保证所有行的开关/模式/箭头都对齐。
              removable !== null && removable.indexOf(row.name) >= 0
                ? h(
                    'button',
                    {
                      type: 'button',
                      className:
                        'pd-row-uninstall' +
                        (confirmUninstall === row.entryId ? ' pd-row-uninstall-confirm' : ''),
                      disabled:
                        pending['uninstall:' + row.entryId] === true || busy || installBusy !== '',
                      title: t('uninstallTitle'),
                      'aria-label': t('uninstall') + ' ' + row.name,
                      onClick: (event) => {
                        event.stopPropagation();
                        applyUninstall(row);
                      },
                    },
                    pending['uninstall:' + row.entryId] === true
                      ? h('span', { className: 'pd-spin' })
                      : h(
                          'svg',
                          {
                            width: 14,
                            height: 14,
                            viewBox: '0 0 14 14',
                            fill: 'none',
                            'aria-hidden': true,
                          },
                          h('path', {
                            d: 'M2.5 3.5 h9 M5.5 3.5 v-1 h3 v1 M4 3.5 l.5 8 h5 l.5 -8 M6 6 v3.5 M8 6 v3.5',
                            stroke: 'currentColor',
                            strokeWidth: 1.2,
                            strokeLinecap: 'round',
                            strokeLinejoin: 'round',
                          }),
                        ),
                  )
                : h('span', null),
              h(
                'button',
                {
                  type: 'button',
                  className: 'pd-row-chev',
                  'data-collapsed': isOpen ? 'false' : 'true',
                  'aria-expanded': isOpen,
                  'aria-label': t('detail'),
                  title: t('detail'),
                  onClick: () => {
                    openDetail(row);
                  },
                },
                h(
                  'svg',
                  { width: 12, height: 12, viewBox: '0 0 12 12', fill: 'none', 'aria-hidden': true },
                  h('path', {
                    d: 'M2 4.2 L6 8 L10 4.2',
                    stroke: 'currentColor',
                    strokeWidth: 1.4,
                    strokeLinecap: 'round',
                    strokeLinejoin: 'round',
                  }),
                ),
              ),
            ),
            isOpen
              ? h(
                  'div',
                  { className: 'pd-detail' },
                  links.length > 0
                    ? h(
                        'div',
                        { className: 'pd-fact' },
                        h('span', { className: 'pd-fact-k' }, t('links')),
                        h(
                          'span',
                          { className: 'pd-fact-v' },
                          links.flatMap((link, index) =>
                            index === 0
                              ? [
                                  h(
                                    'a',
                                    {
                                      key: link.href,
                                      className: 'pd-link',
                                      href: link.href,
                                      target: '_blank',
                                      rel: 'noreferrer',
                                    },
                                    link.label,
                                  ),
                                ]
                              : [
                                  h('span', { key: link.href + ':dot', className: 'pd-dot' }, ' · '),
                                  h(
                                    'a',
                                    {
                                      key: link.href,
                                      className: 'pd-link',
                                      href: link.href,
                                      target: '_blank',
                                      rel: 'noreferrer',
                                    },
                                    link.label,
                                  ),
                                ],
                          ),
                        ),
                      )
                    : null,
                  facts.map(([label, value]) =>
                    h(
                      'div',
                      { className: 'pd-fact', key: label },
                      h('span', { className: 'pd-fact-k' }, label),
                      h('span', { className: 'pd-fact-v', title: String(value) }, String(value)),
                    ),
                  ),
                  desc === null
                    ? null
                    : h(
                        'div',
                        { className: 'pd-fact pd-fact-block' },
                        h('span', { className: 'pd-fact-k' }, t('dFunction')),
                        h('span', { className: 'pd-fact-v pd-desc' }, desc),
                      ),
                  detail.status === 'error'
                    ? h('div', { className: 'pd-note' }, t('detailFail') + ' · ' + detail.message)
                    : null,
                  detail.status === 'loading'
                    ? h('div', { className: 'pd-note' }, t('loading'))
                    : null,
                  removable !== null && removable.indexOf(row.name) >= 0
                    ? h(
                        'div',
                        { className: 'pd-fact pd-fact-block' },
                        h('span', { className: 'pd-fact-k' }, t('uninstall')),
                        h(
                          'span',
                          { className: 'pd-fact-v pd-uninstall' },
                          h(
                            'button',
                            {
                              type: 'button',
                              className: 'pd-btn pd-btn-danger',
                              disabled:
                                pending['uninstall:' + row.entryId] === true ||
                                busy ||
                                installBusy !== '',
                              onClick: () => {
                                applyUninstall(row);
                              },
                            },
                            pending['uninstall:' + row.entryId] === true
                              ? t('uninstallRunning')
                              : confirmUninstall === row.entryId
                                ? t('uninstallConfirm')
                                : t('uninstall'),
                          ),
                          h(
                            'span',
                            { className: 'pd-note pd-note-inline' },
                            row.name === 'dsh-our-free-model'
                              ? t('uninstallFreeModel')
                              : t('uninstallWarn'),
                          ),
                        ),
                      )
                    : removable === null && removableError !== ''
                      ? h(
                          'div',
                          { className: 'pd-note' },
                          t('uninstallUnavailable') + ' · ' + removableError + ' ',
                          h(
                            'button',
                            {
                              type: 'button',
                              className: 'pd-btn',
                              onClick: () => {
                                checkRemovable();
                              },
                            },
                            t('refresh'),
                          ),
                        )
                      : null,
                )
              : null,
          );
        };

        const groupNode = (group) => {
          const isCollapsed = collapsed[group.key] === true;
          const allLocked = group.rows.length > 0 && group.rows.every((row) => !row.manageable);
          // The server acts on 自动清单 ∩ 页面范围, not on what the search box
          // happens to show, so the confirm dialog must count that set —
          // group.rows is the filtered view and can understate it badly.
          // 这个数字有两个读者：按钮上的「确认关闭 N 个」，和服务端真正会动的
          // 那一批。服务端按「自动名单 ∩ 页面范围」算（actBulk 的 wanted），
          // 而页面范围是按 official 分的——所以这里必须用同一个范围判据，
          // 不能只看当前页的行。2026-12-15：搜索框把这一页过滤成 0 行之后，
          // 按钮显示「0 个」却是可点的，服务端照样把整批 32 个包关掉了。
          const inBulkScope = (row) =>
            group.scope === 'core'
              ? row.official === true
              : group.scope === 'installed'
                ? row.official !== true
                : true;
          const autoInScope = data.rows.filter(
            (row) => row.manageable && isAuto(row) && !row.self && inBulkScope(row) && problemKind(row) === null,
          ).length;
          // 这一页里当前真正能装的包。判据必须和行上的标签同源：updateOf.has()
          // 只说明「查过这个包」，outOfRange（有新版但超出声明范围）和检查失败
          // 的行也在里面，点了必然装不上。和行内按钮一样，只有勾选过的才算——
          // 手动行必须留给用户自己点。
          const updatableHere = current.rows
            .filter(
              (row) =>
                row.manageable &&
                isWatched(row) &&
                updateRowStatus(updateBy.get(row.name) || null, extraBy.get(row.name) || null).kind === 'update',
            )
            .map((row) => row.name);
          return h(
            'div',
            { className: 'pd-group', key: group.key },
            h(
              'div',
              { className: 'pd-group-head', 'data-collapsed': isCollapsed ? 'true' : 'false' },
              h('div', { className: 'pd-title-row' },
              h(
                'button',
                {
                  type: 'button',
                  className: 'pd-chevron',
                  'data-collapsed': isCollapsed ? 'true' : 'false',
                  'aria-expanded': !isCollapsed,
                  'aria-label': group.title,
                  onClick: () => setCollapsed((prev) => ({ ...prev, [group.key]: !isCollapsed })),
                },
                h(
                  'svg',
                  { width: 12, height: 12, viewBox: '0 0 12 12', 'aria-hidden': true },
                  h('path', {
                    d: 'M2 4.2 L6 8 L10 4.2',
                    fill: 'none',
                    stroke: 'currentColor',
                    strokeWidth: 1.4,
                    strokeLinecap: 'round',
                    strokeLinejoin: 'round',
                  }),
                ),
              ),
              h('div', { className: 'pd-group-title' }, group.title),
              h('div', { className: 'pd-group-count' }, String(group.rows.length)),
              ),
              group.showBulk === false
                ? h('div', { className: 'pd-group-note' }, t('groupCoreHiddenNote'))
                : h(
                    'div',
                    { className: 'pd-colhead', onClick: (event) => event.stopPropagation() },
                    h('span', null),
                    h(
                      'div',
                      { className: 'pd-group-bulk' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'pd-btn pd-btn-sm pd-btn-primary',
                    // Nothing on this page is marked 自动, so the one-click
                    // actions would do nothing. Grey them out instead of
                    // letting the user fire an empty run.
                    disabled: busy || allLocked || running || autoInScope === 0,
                    title: autoInScope === 0 ? t('rosterEmpty') : undefined,
                    onClick: () => bulk(true, group.scope, autoInScope),
                  },
                  t('enableAll'),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'pd-btn pd-btn-sm pd-btn-danger',
                    disabled: busy || allLocked || running || autoInScope === 0,
                    title: autoInScope === 0 ? t('rosterEmpty') : undefined,
                    onClick: () => bulk(false, group.scope, autoInScope),
                  },
                  t('disableAll'),
                ),
                // 「整批一次」按钮从这里删掉了：更新流程本来就内嵌了整批热替换
                // (applyUpdates -> hotSwapUpdated)，主列表不需要常驻入口；
                // server 端 /bulk save:true API 保留，真要用加个开关就能回来。
                h('span', { className: 'pd-group-bulk-sep' }),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'pd-btn pd-btn-sm',
                    disabled: busy || running,
                    onClick: () => setGroupAuto(group.scope, true),
                  },
                  t('markAllAuto'),
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'pd-btn pd-btn-sm',
                    disabled: busy || running,
                    onClick: () => setGroupAuto(group.scope, false),
                  },
                  t('markNoneAuto'),
                ),
                // 这一页有可更新的包时，就地给一个一键更新：不用切到更新页、
                // 不用重新勾选，只装这一页里真正有新版的那些。
                updatableHere.length === 0
                  ? null
                  : h(
                      'button',
                      {
                        type: 'button',
                        className: 'pd-btn pd-btn-sm pd-btn-primary',
                        disabled: busy || running || updatesBusy !== '',
                        title: t('updateAll') + '：' + updatableHere.join(', '),
                        onClick: () => applyUpdates(updatableHere),
                      },
                      t('updateAll') + ' (' + updatableHere.length + ')',
                    ),
                    ),
                    h('span', { className: 'pd-colhead-label' }, t('colPower')),
                    h('span', { className: 'pd-colhead-label' }, t('colMode')),
                    h('span', null),
                    h('span', null),
                  ),
            ),
            isCollapsed ? null : h('div', null, group.rows.map(rowNode)),
          );
        };

        // 更新信息按包名索引：这一页既要用它显示 0.3.6 → 0.3.8，也要用它
        // 判断某一行到底有没有新版。
        const updateBy = new Map();
        if (updates !== null && Array.isArray(updates.rows)) {
          for (const row of updates.rows) if (typeof row.name === 'string') updateBy.set(row.name, row);
        }
        const extraBy = new Map();
        if (extras !== null && Array.isArray(extras.rows)) {
          for (const row of extras.rows) if (typeof row.name === 'string') extraBy.set(row.name, row);
        }

        // 「一键更新」作用于：勾上（自动名单）且有新版的行。勾选本身就是设置，
        // 落在 state.json 的 auto 里，所以这里没有临时勾选状态——关掉面板再打开，
        // 勾还是那几个。
        const updateCandidates = (() => {
          const names = new Set();
          const add = (name) => {
            if (typeof name === 'string' && name !== '' && names.has(name) === false) names.add(name);
          };
          // 判据必须和行上的标签同源：updateRowStatus 说 update 才算。以前这里
          // 用 updateOf.has(name)，那只是「查过这个包」——outOfRange（有新版但
          // 超出声明范围）和检查失败的行都被算进了「全部更新」，按钮数字比实际
          // 能装的多，点下去那几行必然失败。
          for (const row of data !== null && Array.isArray(data.rows) ? data.rows : []) {
            if (!row.manageable || row.self === true || !isWatched(row)) continue;
            if (updateRowStatus(updateBy.get(row.name) || null, extraBy.get(row.name) || null).kind === 'update') {
              add(row.name);
            }
          }
          // extras 里没有对应状态行的包（只在 package.json 留了条目的）也要算上，
          // 它们同样有 updateRowStatus 判定。
          for (const row of extras !== null && Array.isArray(extras.rows) ? extras.rows : []) {
            if (typeof row.name !== 'string' || !inWatched(row.name)) continue;
            if (updateRowStatus(null, row).kind === 'update') add(row.name);
          }
          return [...names];
        })();
        candidatesRef.current = updateCandidates;

        const busyRow = (name) =>
          job !== null && job.running === true && Array.isArray(job.names) && job.names.indexOf(name) >= 0;
        const roundRow = (name) =>
          job !== null && job.running === true && Array.isArray(job.installing) && job.installing.indexOf(name) >= 0;

        const rosterRow = (row, extra) => {
          const busyNow = busyRow(row.name);
          const inRound = busyNow && roundRow(row.name);
          const info = updateBy.get(row.name) || null;
          // 五种状态分开：没查过 / 检查失败 / 超出声明范围 / 可更新 / 真最新。
          // 以前只有「有新版 / 已是最新」两种，没查过和读失败的行都被写成
          // 「已是最新」，用户看到的就是一整列假话。
          const status = updateRowStatus(info, extra);
          const fresh = status.kind === 'update';
          const on = isWatched(row);
          // spec / kind 也来自 extras 渠道：github、本地压缩包同样有 spec，
          // 只看 info 会让这几类行丢掉来源标签。
          const spec = status.spec !== '' ? status.spec : null;
          const kind = status.kindOf !== '' ? status.kindOf : null;
          const from = status.source;
          const current = status.current;
          const latest = status.latest;
          const cls =
            'pd-update-row' +
            (on ? ' pd-update-row-on' : ' pd-update-row-off') +
            (fresh ? ' pd-update-row-fresh' : '') +
            (status.kind === 'error' ? ' pd-update-row-bad' : '') +
            (busyNow ? ' pd-update-row-busy' : '');
          return h(
            'label',
            { key: row.name, className: cls, title: t('pickHint') },
            h('input', {
              type: 'checkbox',
              className: 'pd-check',
              checked: on,
              disabled: updatesBusy !== '' || busyNow,
              // 只动「参与一键更新」，绝不碰自动/手动。
              onChange: () => setWatched(row, !on),
            }),
            h(
              'span',
              { className: 'pd-update-main' },
              h(
                'span',
                { className: 'pd-update-line' },
                h('span', { className: 'pd-update-name' }, row.name),
                typeof spec === 'string' && kind !== 'exact' ? h('code', { className: 'pd-update-spec' }, spec) : null,
                fresh ? h('span', { className: 'pd-update-tag' }, t('updateTagNew')) : null,
              ),
              // 中文名与说明：主列表每行都有这一行副标题，更新页一度只有裸包名，
              // 两边看起来不像一套界面。没写说明、或说明就是包名本身时不占位。
              typeof row.description === 'string' && row.description !== '' && row.description !== row.name
                ? h('span', { className: 'pd-update-sub', title: row.description }, row.description)
                : null,
              // 当前装的是哪一版：更新页以前只有包名，要判断「要不要升、升到哪」
              // 还得回主列表找。这一行只在真的查过、有版本号时才出现。
              // 有新版的行右边已经写了「v当前 → v目标」，这里再写一遍当前版本
              // 就是同一行出现两次同一个数字。
              status.current === '' || status.kind === 'update'
                ? null
                : h('span', { className: 'pd-update-now' }, 'v' + status.current),
            ),
            // 右半只有两种形态：有新版就报「从 → 到」（目标版本是重点），
            // 没有就一行淡字。没有中间状态，就不会出现 0.16.0 → 0.16.0。
            status.kind === 'update'
              ? h(
                  'span',
                  { className: 'pd-update-ver' },
                  h('span', { className: 'pd-update-from' }, 'v' + current),
                  h('span', { className: 'pd-update-arrow' }, '→'),
                  h('span', { className: 'pd-update-to' }, 'v' + latest),
                  from === '' || from === 'npm' ? null : h('span', { className: 'pd-update-src' }, from),
                )
              : status.kind === 'error'
                ? h(
                    'span',
                    { className: 'pd-update-ver pd-update-ver-bad', title: status.error === null ? '' : String(status.error) },
                    // 只说「检查失败」等于没说：用户点不开原因就看不出是网络、
                    // 是源挂了、还是包被删了。截断一段原因直接写在行里。
                    t('updateCheckFailed') +
                      (status.error === null || status.error === ''
                        ? ''
                        : ' · ' + String(status.error).slice(0, 60)),
                  )
                : status.kind === 'outOfRange'
                  ? h(
                      'span',
                      { className: 'pd-update-ver pd-update-ver-warn', title: t('updateOutOfRangeHint', { v: latest, spec }) },
                      'v' + latest + ' · ' + t('updateOutOfRange'),
                    )
                  : status.kind === 'unchecked'
                    ? h('span', { className: 'pd-update-ver pd-update-ver-unchecked' }, '— ' + t('updateUnchecked'))
                    : status.kind === 'noUpstream'
                      ? h('span', { className: 'pd-update-ver pd-update-ver-idle' }, t('updateNoUpstream'))
                      : h('span', { className: 'pd-update-ver pd-update-ver-idle' }, t('upToDate')),
            busyNow
              ? h('span', {
                  className: 'pd-spin pd-update-busy' + (inRound ? ' pd-spin-live' : ''),
                  title: t('rowUpdating'),
                })
              : null,
          );
        };

        const installPanel = h(
          'div',
          { className: 'pd-updates' },
          h(
            'div',
            { className: 'pd-install-head' },
            h('span', { className: 'pd-install-label' }, t('installTitle')),
            h('input', {
              className: 'pd-input pd-install-input',
              type: 'text',
              value: installSpec,
              placeholder: t('installSpecPlaceholder'),
              onChange: (event) => {
                setInstallSpec(event.target.value);
                setInstallInfo(null);
              },
              onKeyDown: (event) => {
                if (event.key === 'Enter') inspectInstall();
              },
            }),
            h(
              'button',
              {
                type: 'button',
                className: 'pd-btn',
                disabled: installBusy !== '' || installSpec.trim() === '',
                onClick: inspectInstall,
              },
              installBusy === 'check' ? t('updateChecking') : t('installCheck'),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'pd-btn pd-btn-primary',
                disabled: installBusy !== '' || installSpec.trim() === '',
                onClick: runInstall,
              },
              installBusy === 'install' ? t('installRunning') : t('installRun'),
            ),
          ),
          installInfo === null
            ? null
            : installInfo.ok === true
              ? h(
                  'div',
                  { className: 'pd-update-log pd-update-log-ok' },
                  t('installOk') +
                    ' · ' +
                    String(installInfo.data.name ?? '') +
                    (typeof installInfo.data.version === 'string'
                      ? ' v' + installInfo.data.version
                      : '') +
                    (typeof installInfo.data.kind === 'string' ? ' · ' + installInfo.data.kind : '') +
                    (typeof installInfo.data.description === 'string' && installInfo.data.description !== ''
                      ? ' · ' + installInfo.data.description
                      : ''),
                )
              : h(
                  'div',
                  { className: 'pd-update-log pd-update-log-bad' },
                  t('installRefused') +
                    (installInfo.problem !== '' ? ' · ' + installInfo.problem : '') +
                    (installInfo.message !== '' ? ' · ' + installInfo.message : ''),
                ),
          installLog === null
            ? null
            : h(
                'div',
                { className: 'pd-update-log ' + (installLog.ok ? 'pd-update-log-ok' : 'pd-update-log-bad') },
                installLog.ok ? t('installDone') : t('updateFailed'),
                installLog.data.message ? ' · ' + String(installLog.data.message) : '',
                Array.isArray(installLog.data.pendingBuilds) && installLog.data.pendingBuilds.length > 0
                  ? ' · ' + installLog.data.pendingBuilds.join(', ')
                  : '',
                typeof installLog.data.output === 'string' && installLog.data.output !== ''
                  ? h('pre', { className: 'pd-update-log-out' }, installLog.data.output.slice(-1500))
                  : null,
              ),
        );


        const updatePanel = h(
          'div',
          { className: 'pd-updates' },
          h(
            'div',
            { className: 'pd-update-bar' },
            h(
              'button',
              { type: 'button', className: 'pd-btn', disabled: updatesBusy !== '', onClick: () => checkUpdates() },
              updatesBusy === 'check' ? t('updateChecking') : t('checkUpdates'),
            ),
            h(
              'button',
              {
                type: 'button',
                className: 'pd-btn pd-btn-primary',
                disabled: updatesBusy !== '' || updateCandidates.length === 0,
                // 不传参：applyUpdates(undefined) 才算「按勾选集来」。
                // 直接把函数交给 onClick 会把 MouseEvent 当成名单递进去。
                onClick: () => applyUpdates(),
              },
              t('updateAll') + (updateCandidates.length > 0 ? ' (' + updateCandidates.length + ')' : ''),
            ),
            h(
              'button',
              { type: 'button', className: 'pd-btn', onClick: viewLog },
              t('viewLog'),
            ),
            // 一键更新只认「自动」名单，这里把它写在按钮旁边，免得用户对着
            // 一排没勾上的行猜为什么。
            h('span', { className: 'pd-update-note' }, t('pickHint')),
          ),
          logText === null
            ? null
            : h(
                'div',
                { className: 'pd-update-log-out' },
                h('div', null, t('logPath') + ': ' + String(logText.path || '')),
                h(
                  'div',
                  { className: 'pd-update-log-out' },
                  logText.text === null || logText.text === undefined
                    ? (logText.error !== undefined ? String(logText.error) : t('logEmpty'))
                    : String(logText.text).slice(-4000),
                ),
              ),
          (() => {
            if (updatesBusy === 'check') return h('div', { className: 'pd-empty' }, t('updateChecking'));
            if (data === null) return h('div', { className: 'pd-empty' }, t('loading'));
            // 这一页列出所有插件，而不是只列「有新版」的那几个：勾选是设置在
            // 先，装包在后，用户得能看到完整名单才能决定谁参与一键更新。
            const all = Array.isArray(data.rows) ? data.rows : [];
            // updateBy 里每个「查过」的包都有一行，所以 has() 只说明查过、不代表
            // 有新版，拿它排序会退化成纯字母序。真正排前面的是 hasUpdate，其次是
            // 有新版但超出本插件版本范围的那一行，其余按名字。
            const updateRankOf = (name) => {
              const info = updateBy.get(name) || extraBy.get(name) || null;
              if (info === null) return 2;
              if (info.hasUpdate === true) return 0;
              if (info.outOfRange === true) return 1;
              return 2;
            };
            const rows = all
              .filter((row) => row.manageable === true && row.self !== true && isPlugin(row))
              .sort((left, right) => {
                const leftRank = updateRankOf(left.name);
                const rightRank = updateRankOf(right.name);
                if (leftRank !== rightRank) return leftRank - rightRank;
                return left.name.localeCompare(right.name);
              });
            const known = new Set(rows.map((row) => row.name));
            // extras 里那些在状态列表里找不到的包（少数只在 package.json 里留
            // 了条目的）也列出来，否则它们会凭空消失。
            const orphans = extras !== null && Array.isArray(extras.rows)
              ? extras.rows.filter((row) => typeof row.name === 'string' && !known.has(row.name))
              : [];
            if (rows.length === 0 && orphans.length === 0) {
              return h('div', { className: 'pd-empty' }, t('updateNone'));
            }
            const ticked = rows.filter((row) => isWatched(row)).length;
            return [
              h(
                'div',
                { key: 'roster-bar', className: 'pd-roster-bar' },
                h(
                  'span',
                  { className: 'pd-roster-count' },
                  t('rosterTallyLabel') + ' ',
                  h('b', null, String(ticked)),
                  ' / ' + String(rows.length),
                ),
                // 老宿主不认 mode:'names'（批量勾选是后加的）。按钮就不显示，
                // 而不是给一个点了报 400 的按钮。
                data.supports === undefined || data.supports === null || data.supports.rosterNames !== true
                  ? null
                  : h(
                  'span',
                  { className: 'pd-roster-act' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'pd-btn pd-btn-sm',
                      disabled: updatesBusy !== '' || ticked === rows.length,
                      onClick: () => setRosterAll(rows.map((row) => row.name), true),
                    },
                    t('selectAllRoster'),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'pd-btn pd-btn-sm',
                      disabled: updatesBusy !== '' || ticked === 0,
                      onClick: () => setRosterAll(rows.map((row) => row.name), false),
                    },
                    t('selectNoneRoster'),
                  ),
                ),
              ),
              h(
                'div',
                { key: 'roster-list', className: 'pd-roster' },
                ...rows.map((row) => rosterRow(row, extraBy.get(row.name) || null)),
                ...orphans.map((row) =>
                h(
                  'label',
                  { key: row.name, className: 'pd-update-row pd-update-row-off' },
                  h('input', { type: 'checkbox', className: 'pd-check', checked: inWatched(row.name), disabled: true }),
                  h(
                    'span',
                    { className: 'pd-update-main' },
                    h('span', { className: 'pd-update-name' }, row.name),
                    h('span', { className: 'pd-update-spec pd-update-orphan' }, t('orphanRow')),
                  ),
                  row.hasUpdate === true
                    ? h(
                        'span',
                        { className: 'pd-update-ver' },
                        h('span', { className: 'pd-update-from' }, String(row.current || '')),
                        h('span', { className: 'pd-update-arrow' }, '→'),
                        h('span', { className: 'pd-update-to' }, String(row.latest || '')),
                      )
                    : h('span', { className: 'pd-update-ver pd-update-ver-idle' }, t('upToDate')),
                ),
                ),
              ),
            ];
          })(),
          (() => {
            // 「有新版但超出范围」单独列一段：它不是错误，也不该被批量更新
            // 静默吞掉，放在主列表下面说明原因最省解释成本。
            const state = updatePageState(updates, false);
            const outOfRange = state.kind === 'list' ? state.outOfRange : [];
            if (outOfRange.length === 0) return null;
            return h(
              'div',
              { className: 'pd-up-section' },
              h('div', null, t('updateOutOfRange') + ' (' + outOfRange.length + ')'),
              h(
                'div',
                { className: 'pd-up-oob' },
                outOfRange.map((row) =>
                  h(
                    'div',
                    { key: row.name, className: 'pd-up-oob-row' },
                    h('b', null, row.name),
                    h('span', null, row.current + ' → ' + row.latest),
                    typeof row.spec === 'string' ? h('code', null, row.spec) : null,
                  ),
                ),
              ),
            );
          })(),
          updateLog === null
            ? null
            : h(
                'div',
                {
                  className:
                    'pd-update-log ' + (updateLog.ok === true ? 'pd-update-log-ok' : 'pd-update-log-bad'),
                },
                h(
                  'div',
                  null,
                  h(
                    'b',
                    null,
                    updateLog.waiting === true
                      ? '…'
                      : updateLog.ok === true && updateLog.queued === true
                        ? t('updateQueued')
                        : updateLog.ok === true
                          ? t('updateDone') + ' (' + (updateLog.updated ? updateLog.updated.length : 0) + ')'
                          : updateLog.rolledBack === true
                            ? t('updateRolledBack')
                            : t('updateFailed'),
                  ),
                  h(
                    'span',
                    null,
                    ' · ' +
                      (updateLog.ok === true && updateLog.queued === true
                        ? t('queueHint')
                        : updateLog.ok === true
                          ? // 宿主给了说明（already current / 无需升级 / 超范围提示）就照实显示，
                            // 别一律换成「重启一次」——那会把「什么都没装」说成「装好了等重启」。
                            typeof updateLog.message === 'string' && updateLog.message !== ''
                            ? updateLog.message
                            : updateLog.partialSwap === true
                              ? // 一部分渠道换进去了、一部分没有：既不能说"已热替换"，
                                // 也不能说全都要重启。
                                t('updatePartialSwap')
                              : updateLog.hotSwap && updateLog.hotSwap.ok === true
                                ? t('updateSwapped')
                                : t('updateRestart')
                          : updateLog.waiting === true
                            ? t('updateWait')
                            : String(updateLog.message || '')),
                  ),
                ),
                // 只算一次，两个列表共用一份结果：纯函数重复调用没有副作用，
                // 但两处各算一次意味着两份渲染可能对不上（上一次就是这么漂的）。
                (() => {
                  const lines = renderUpdateReport(updateLog, { unknown: t('updateUnknown') });
                  return [
                    lines.updated.length > 0
                      ? h(
                          'div',
                          { key: 'ok-list', className: 'pd-update-list' },
                          lines.updated.map((line, index) =>
                            h('div', { key: index, className: 'pd-update-item' }, line),
                          ),
                        )
                      : null,
                    // failed 是空数组时不画框：一个空的 pd-update-log-out 看起来像
                    // 「有失败但没显示」，比不画更让人困惑。
                    lines.failed.length > 0
                      ? h(
                          'div',
                          { key: 'fail-list', className: 'pd-update-log-out' },
                          lines.failed.map((line, index) =>
                            h('div', { key: index, className: 'pd-update-item' }, line),
                          ),
                        )
                      : null,
                  ];
                })(),
              ),
        );

        // 数据形状见 lib/skills.js skillSnapshot()：roots[].skills[] 已按
        // 优先级定过 winner / shadowedBy，并叠加了本插件自己的开关状态。
        const skillRoots =
          skillsData === null || !Array.isArray(skillsData.roots) ? [] : skillsData.roots;
        // Names a scan root by its key. Delegates to skillRootTitle so the
        // headings and the "shadowed by" hints agree in both languages; an
        // unknown key still falls back to the label the host sent.
        const skillRootLabel = (key) => {
          const found = skillRoots.find((root) => root.key === key);
          return skillRootTitle(found !== undefined ? found : { key }, t);
        };
        const skillNeedle = skillsQuery.trim().toLowerCase();
        const skillMatches = (skill) => {
          if (skillNeedle === '') return true;
          const hay =
            skill.name + ' ' + (skill.description || '') + ' ' + (skill.customNote || '');
          return hay.toLowerCase().indexOf(skillNeedle) >= 0;
        };
        const skillStateOk = (skill) => {
          if (skillsFilter === 'enabled') return skill.enabled === true;
          if (skillsFilter === 'disabled') return skill.enabled !== true;
          return true;
        };
        const skillGroups = skillRoots
          .filter(
            (root) =>
              root.exists !== false &&
              ((root.skills || []).length > 0 || root.external === true),
          )
          .map((root) => ({
            root,
            skills: (root.skills || [])
              .filter((skill) => skillMatches(skill) && skillStateOk(skill))
              .sort((a, b) => a.name.localeCompare(b.name)),
          }))
          .filter(
            (group) =>
              group.skills.length > 0 ||
              (group.root.external === true && group.root.exists !== false),
          );
        const skillShown = skillGroups.reduce((n, group) => n + group.skills.length, 0);
        const skillCounts = { total: 0, on: 0, off: 0, external: 0 };
        // 别的 agent 的副本不进「开/关」统计：用户一个都控制不了，把它们算进
        // 「已启用」读起来就是「我开启了 400 多个技能」的假话。单独记一个数。
        for (const root of skillRoots) {
          for (const skill of root.skills || []) {
            if (root.external === true || skill.external === true) {
              skillCounts.external += 1
              continue
            }
            skillCounts.total += 1;
            if (skill.enabled === true) skillCounts.on += 1;
            else skillCounts.off += 1;
          }
        }
        const skillStat = (key, content) =>
          h(
            'button',
            {
              type: 'button',
              className: 'pd-stat' + (skillsFilter === key ? ' pd-stat-on' : ''),
              'aria-pressed': skillsFilter === key,
              onClick: () => setSkillsFilter(skillsFilter === key ? 'all' : key),
            },
            content,
          );
        const skillsStats = h(
          'div',
          { className: 'pd-stats' },
          skillStat('all', [h('b', { key: 'n' }, String(skillCounts.total)), ' ' + t('unitSkills')]),
          skillStat('enabled', [t('on') + ' ', h('b', { key: 'n' }, String(skillCounts.on))]),
          skillStat('disabled', [t('off') + ' ', h('b', { key: 'n' }, String(skillCounts.off))]),
          skillCounts.external > 0
            ? h(
                'span',
                { className: 'pd-stat-ext', title: t('skillManagedBy', { tool: t('skillExternal') }) },
                t('skillExternal') + ' ',
                h('b', { key: 'ext' }, String(skillCounts.external)),
              )
            : null,
          skillShown === skillCounts.total
            ? null
            : h('span', null, t('shown') + ' ', h('b', null, String(skillShown))),
          h('input', {
            className: 'pd-input',
            type: 'search',
            value: skillsQuery,
            placeholder: t('skillsSearch'),
            onChange: (event) => setSkillsQuery(event.target.value),
          }),
        );
        const skillRowNode = (root, skill) => {
          const key = root.key + '/' + skill.name;
          const isOpen = expanded['skill:' + key] === true;
          const readonly = root.writable === false;
          const blocked =
            readonly || !!skill.shadowedBy || skill.loadable === false || root.enabled === false;
          const dotState =
            skill.loadable === false ? 'failed' : skill.enabled === true ? 'running' : 'off';
          const dotLabel =
            dotState === 'failed'
              ? t('skillInvalid')
              : dotState === 'running'
                ? t('phaseActive')
                : t('phaseOff');
          const tags = [];
          if (skill.shadowedBy) {
            tags.push(
              h(
                'span',
                {
                  key: 'sh',
                  className: 'pd-tag pd-tag-warn',
                  title: t('skillShadowedBy', { source: skillRootLabel(skill.shadowedBy.rootKey) }),
                },
                t('skillShadowed'),
              ),
            );
          }
          if (skill.loadable === false) {
            tags.push(h('span', { key: 'inv', className: 'pd-tag pd-tag-err' }, t('skillInvalid')));
          }
          if (skill.linked === true) tags.push(h('span', { key: 'lnk', className: 'pd-tag' }, t('skillLinked')));
          if (readonly) tags.push(h('span', { key: 'ro', className: 'pd-tag' }, t('readOnly')));
          const toggleExpand = () =>
            setExpanded((prev) => ({ ...prev, ['skill:' + key]: !isOpen }));
          const invocKind =
            skill.effectiveModelInvocable === false && skill.effectiveUserInvocable === false
              ? 'invocNone'
              : skill.effectiveModelInvocable === false
                ? 'invocManual'
                : 'invocAll';
          // 自己扫描时只统计了正文字节数；按经验 1 token ≈ 4 字节粗估，
          // 这里只当「这技能有多大」的参考，不冒充精确分词。
          const tokenTotal =
            typeof skill.bodyBytes === 'number' ? Math.round(skill.bodyBytes / 4) : null;
          return h(
            'div',
            { className: 'pd-item', key },
            h(
              'div',
              {
                className: 'pd-row' + (isOpen ? ' pd-row-open' : ''),
                onClick: toggleExpand,
              },
              h('span', {
                className: 'pd-dot-status pd-dot-' + dotState,
                title: dotLabel,
                'aria-label': dotLabel,
              }),
              h(
                'div',
                { className: 'pd-name' },
                h('div', { className: 'pd-name-main pd-name-fixed', title: skill.path }, skill.name),
                h(
                  'div',
                  { className: 'pd-name-sub', title: skill.description || '' },
                  skill.description || t('skillNoDesc'),
                ),
                tags.length > 0 ? h('div', { className: 'pd-tags' }, tags) : null,
              ),
              h(
                'div',
                { className: 'pd-cell pd-cell-power', onClick: (event) => event.stopPropagation() },
                // 只读组里不放开关：一个永远点不动的开关比一个明确的锁更像坏了。
                readonly
                  ? h(
                      'span',
                      {
                        className: 'pd-lock',
                        title:
                          root.external === true
                          ? t('skillManagedBy', { tool: skillRootTitle(root, t) })
                          : t('readOnly'),
                        'aria-label':
                          root.external === true
                            ? t('skillManagedBy', { tool: skillRootTitle(root, t) })
                            : t('readOnly'),
                      },
                      h(
                        'svg',
                        { width: 12, height: 12, viewBox: '0 0 12 12', 'aria-hidden': true },
                        h('rect', {
                          x: 2.5, y: 5.4, width: 7, height: 5.1, rx: 1.2,
                          fill: 'none', stroke: 'currentColor', strokeWidth: 1.2,
                        }),
                        h('path', {
                          d: 'M4.2 5.4 V4.1 a1.8 1.8 0 0 1 3.6 0 v1.3',
                          fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round',
                        }),
                      ),
                    )
                  : h(PowerSwitch, {
                      checked: skill.enabled === true,
                      pending: pending['skill:' + key] === true,
                      disabled: blocked,
                      label: t('skillToggle') + ' ' + (skill.name),
                      onChange: (next) => void toggleSkill(root, skill, next),
                    }),
              ),
              // 技能没有「自动/手动」与卸载两列：占位保住行网格几何。
              h('span'),
              h('span'),
              h(
                'button',
                {
                  type: 'button',
                  className: 'pd-row-chev',
                  'data-collapsed': isOpen ? 'false' : 'true',
                  'aria-expanded': isOpen,
                  'aria-label': t('detail'),
                  title: t('detail'),
                  onClick: (event) => {
                    event.stopPropagation();
                    toggleExpand();
                  },
                },
                h(
                  'svg',
                  { width: 12, height: 12, viewBox: '0 0 12 12', fill: 'none', 'aria-hidden': true },
                  h('path', {
                    d: 'M2 4.2 L6 8 L10 4.2',
                    stroke: 'currentColor',
                    strokeWidth: 1.4,
                    strokeLinecap: 'round',
                    strokeLinejoin: 'round',
                  }),
                ),
              ),
            ),
            isOpen
              ? h(
                  'div',
                  { className: 'pd-detail' },
                  h(
                    'div',
                    { className: 'pd-fact' },
                    h('span', { className: 'pd-fact-k' }, t('skillPath')),
                    h('span', { className: 'pd-fact-v', title: skill.path }, skill.path),
                  ),
                  h(
                    'div',
                    { className: 'pd-fact' },
                    h('span', { className: 'pd-fact-k' }, t('skillRoot')),
                    h('span', { className: 'pd-fact-v' }, skillRootTitle(root, t)),
                  ),
                  h(
                    'div',
                    { className: 'pd-fact' },
                    h('span', { className: 'pd-fact-k' }, t('skillScope')),
                    h(
                      'span',
                      { className: 'pd-fact-v' },
                      t(root.scope === 'project' ? 'scopeProject' : 'scopeUser'),
                    ),
                  ),
                  tokenTotal === null
                    ? null
                    : h(
                        'div',
                        { className: 'pd-fact' },
                        h('span', { className: 'pd-fact-k' }, t('skillTokens')),
                        h('span', { className: 'pd-fact-v' }, '≈' + tokenTotal.toLocaleString()),
                      ),
                  h(
                    'div',
                    { className: 'pd-fact' },
                    h('span', { className: 'pd-fact-k' }, t('skillInvocation')),
                    h('span', { className: 'pd-fact-v' }, t(invocKind)),
                  ),
                  skill.customNote
                    ? h(
                        'div',
                        { className: 'pd-fact pd-fact-block' },
                        h('span', { className: 'pd-fact-k' }, t('skillNote')),
                        h('span', { className: 'pd-fact-v pd-desc' }, skill.customNote),
                      )
                    : null,
                  skill.shadowedBy
                    ? h(
                        'div',
                        { className: 'pd-fact pd-fact-block' },
                        h('span', { className: 'pd-fact-k' }, t('skillShadowed')),
                        h(
                          'span',
                          { className: 'pd-fact-v' },
                          t('skillShadowedBy', { source: skillRootLabel(skill.shadowedBy.rootKey) }),
                        ),
                      )
                    : null,
                  skill.problem
                    ? h(
                        'div',
                        { className: 'pd-fact pd-fact-block' },
                        h('span', { className: 'pd-fact-k' }, t('skillDiagnostics')),
                        h('span', { className: 'pd-fact-v' }, String(skill.problem)),
                      )
                    : null,
                )
              : null,
          );
        };
        const skillGroupNode = (group) => {
          const collapseKey = 'skills:' + group.root.key;
          // 别的 agent 的目录：只读、只展示。整组换一套克制的标记，而不是把
          // 267 个可点但点不动的开关铺在页面上。
          const external = group.root.external === true;
          // 全是重复副本的来源（例如 ~/.codex/skills 里的旧拷贝）默认折叠：
          // 它们在这里点不了开关，展开只是信息，不该占满整页。
          const allShadowed = group.skills.every((skill) => !!skill.shadowedBy);
          const explicit = collapsed[collapseKey];
          const isCollapsed = explicit === undefined ? allShadowed : explicit === true;
          return h(
            'div',
            {
              className: 'pd-group' + (external ? ' pd-group-external' : ''),
              key: group.root.key,
            },
            h(
              'div',
              { className: 'pd-group-head', 'data-collapsed': isCollapsed ? 'true' : 'false' },
              h(
                'div',
                { className: 'pd-title-row' },
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'pd-chevron',
                    'data-collapsed': isCollapsed ? 'true' : 'false',
                    'aria-expanded': !isCollapsed,
                    'aria-label': skillRootTitle(group.root, t),
                    onClick: () =>
                      setCollapsed((prev) => ({ ...prev, [collapseKey]: !isCollapsed })),
                  },
                  h(
                    'svg',
                    { width: 12, height: 12, viewBox: '0 0 12 12', 'aria-hidden': true },
                    h('path', {
                      d: 'M2 4.2 L6 8 L10 4.2',
                      fill: 'none',
                      stroke: 'currentColor',
                      strokeWidth: 1.4,
                      strokeLinecap: 'round',
                      strokeLinejoin: 'round',
                    }),
                  ),
                ),
                h('div', { className: 'pd-group-title' }, skillRootTitle(group.root, t)),
                external
                  ? h('span', { className: 'pd-badge-external' }, t('skillExternal'))
                  : null,
                h('div', { className: 'pd-group-count' }, String(group.skills.length)),
              ),
              h(
                'div',
                { className: 'pd-group-note', title: group.root.path },
                group.root.path +
                  (external ? ' · ' + t('skillManagedBy', { tool: skillRootTitle(group.root, t) }) : '') +
                  (allShadowed ? ' · ' + t('skillShadowed') : ''),
              ),
            ),
            isCollapsed ? null : h('div', null, group.skills.map((skill) => skillRowNode(group.root, skill))),
          );
        };
        // 有缓存就先画列表：重扫失败也只是旧数据 + 一行提示，不该把已有内容替换成错误页。
        const skillsStale =
          skillsError !== null && skillsData !== null
            ? h(
                'div',
                { className: 'pd-toast pd-toast-warn' },
                t('skillsStale') + ' · ' + String(skillsError.message),
              )
            : null;
        const skillsPanel =
          skillsData !== null
            ? skillGroups.length === 0
              ? h('div', null, skillsStale, h('div', { className: 'pd-empty' }, t('skillsEmpty')))
              : h('div', null, skillsStale, skillGroups.map(skillGroupNode))
            : skillsError !== null
              ? h(
                  'div',
                  { className: 'pd-empty' },
                  t('skillsLoadFailed') + ' · ' + String(skillsError.message),
                )
              : h('div', { className: 'pd-empty' }, t('loading'));

        return h(
          'div',
          { className: 'pd-root' },
          h('style', { dangerouslySetInnerHTML: { __html: CSS } }),
          h(
            'div',
            { className: 'pd-scroll' },
            h(
              'div',
              { className: 'pd-inner' },
              h(
                'div',
                { className: 'pd-head' },
                h(
                  'div',
                  null,
                  h('div', { className: 'pd-title' }, view === 'skills' ? t('titleSkills') : t('title')),
                  h('div', { className: 'pd-sub' }, view === 'skills' ? t('subtitleSkills') : t('subtitle')),
                  // 「技能」不放页签条：它是另一页，入口是标题下一层的灰底分段。
                  // 分段常驻，所以技能页上也能一眼看到怎么回插件页。
                  h(
                    'div',
                    { className: 'pd-views', role: 'group', 'aria-label': t('title') },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'pd-view' + (view === 'plugins' ? ' pd-view-on' : ''),
                        'aria-pressed': view === 'plugins',
                        onClick: () => setView('plugins'),
                      },
                      t('viewPlugins'),
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'pd-view' + (view === 'skills' ? ' pd-view-on' : ''),
                        'aria-pressed': view === 'skills',
                        onClick: () => setView('skills'),
                      },
                      t('viewSkills'),
                      skillsData !== null &&
                      skillsData.summary &&
                      typeof skillsData.summary.total === 'number'
                        ? h('span', { className: 'pd-view-n' }, String(skillsData.summary.total))
                        : null,
                    ),
                  ),
                ),
                h(
                  'div',
                  { className: 'pd-head-act' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'pd-close',
                      title: t('close'),
                      'aria-label': t('close'),
                      onClick: () => {
                        ctx.layout.selectPanel(null);
                      },
                    },
                    '×',
                  ),
                  h(
                    'div',
                    { className: 'pd-seg', role: 'group', 'aria-label': t('title') },
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'pd-seg-item' + (locale === 'zh' ? ' pd-seg-on' : ''),
                        'aria-pressed': locale === 'zh',
                        onClick: () => setLang('zh'),
                      },
                      '中文',
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'pd-seg-item' + (locale === 'en' ? ' pd-seg-on' : ''),
                        'aria-pressed': locale === 'en',
                        onClick: () => setLang('en'),
                      },
                      'English',
                    ),
                  ),
                ),
              ),
          h(
            'div',
            { className: 'pd-toolbar' },
            h(
              'div',
              { className: 'pd-bar' },
              view === 'plugins'
                ? h(
                    'div',
                    { className: 'pd-tabs', role: 'tablist', 'aria-label': t('title') },
                    pages.map((page) =>
                      h(
                        'button',
                        {
                          key: page.key,
                          type: 'button',
                          role: 'tab',
                          className: 'pd-tab' + (tab === page.key ? ' pd-tab-on' : ''),
                          'aria-selected': tab === page.key,
                          onClick: () => setTab(page.key),
                        },
                        page.title,
                        (() => {
                          const badge =
                            page.badge === undefined ? page.rows.length : page.badge;
                          return badge === null
                            ? null
                            : h('span', { className: 'pd-tab-n' }, String(badge));
                        })(),
                      ),
                    ),
                  )
                : null,
              view === 'plugins' ? h('span', { className: 'pd-sep' }) : null,
              // 顶栏不再放「全部更新」：它和「一键全部开启/关闭」并排时太容易
              // 点错，而且主列表的组标题栏里已经有一个了。
              h(
                'button',
                {
                  type: 'button',
                  className: 'pd-btn',
                  disabled: view === 'skills' ? skillsLoading : busy,
                  onClick: view === 'skills' ? () => void loadSkills() : load,
                  title: t('refreshHint'),
                },
                t('refresh'),
              ),
              // 一条通往仓库的路。用真正的 <a> 而不是 window.open：新标签、
              // 中键、右键“在新窗口打开”和悬停看地址都照常工作，弹窗拦截器
              // 也不会把它当成脚本弹出的广告拦掉。
              h(
                'a',
                {
                  className: 'pd-btn pd-star',
                  href: REPO_URL,
                  target: '_blank',
                  rel: 'noreferrer noopener',
                  title: t('starHint'),
                },
                h('span', { className: 'pd-star-mark', 'aria-hidden': 'true' }, '★'),
                t('star'),
              ),
              (view === 'skills' ? skillsLoading : busy)
                ? h(
                    'span',
                    { className: 'pd-tag pd-tag-warn pd-tag-busy' },
                    h('span', { className: 'pd-spin' }),
                    t('loading'),
                  )
                : null,
            ),
            view === 'plugins' && job !== null && job.running === true
              ? h(
                  'div',
                  { className: 'pd-jobbar' },
                  h('span', { className: 'pd-spin' }),
                  h(
                    'span',
                    null,
                    t('jobRunning', { n: String(Array.isArray(job.names) ? job.names.length : 0) }) +
                      (jobPhaseKey(job.phase) === null ? '' : ' · ' + t(jobPhaseKey(job.phase))) +
                      (Array.isArray(job.installing) && job.installing.length > 0 && job.phase !== 'swap'
                        ? ' · ' + job.installing.join(', ')
                        : '') +
                      (typeof job.startedAt === 'string' && Number.isFinite(Date.parse(job.startedAt))
                        ? ' · ' + Math.max(0, Math.round((Date.now() - Date.parse(job.startedAt)) / 1000)) + 's'
                        : ''),
                  ),
                  // 服务端判断这个任务此刻能不能取消。回滚阶段是唯一必须跑完的
                  // 一段，client 不能靠 job.running 自己猜——那样回滚时按钮还在，
                  // 再点一次会把回滚用的 pnpm install 也杀掉。
                  job.cancelable === false
                    ? null
                    : h(
                        'button',
                        { className: 'pd-jobbar-cancel', type: 'button', onClick: cancelJob },
                        t('jobCancel'),
                      ),
                  queued.length === 0
                    ? null
                    : h(
                        'span',
                        { className: 'pd-jobbar-queue' },
                        t('queuedNote', { n: String(queued.length) }) + ' · ' + queued.join(', '),
                        queuedWait === '' ? null : ' · ' + queuedWait,
                      ),
                )
              : null,
            // 重启提醒与排队条是两个独立事实：有排队条目在等、同时又有上一批
            // 装了没热替换的包时，两条都该看得见。以前它们共用一个三元链，
            // 重启条会把「清空队列 / 立即安装」整块挡掉。
            view === 'plugins' && data !== null && data.restartPending
                ? h(
                    'div',
                    { className: 'pd-jobbar pd-jobbar-restart' },
                    // 热替换没做成时，新代码只在磁盘上。这条横幅一直挂着，直到
                    // 真正重启一次——不靠用户记得那一次 toast。
                    h(
                      'span',
                      null,
                      t('restartPending', {
                        names:
                          Array.isArray(data.restartPending.names) && data.restartPending.names.length > 0
                            ? data.restartPending.names.join(', ')
                            : t('updateUnknown'),
                      }),
                    ),
                  )
                : null,
            view === 'plugins' && job === null && queued.length > 0
                ? h(
                    'div',
                    { className: 'pd-jobbar' },
                    h('span', null, t('queuedNote', { n: String(queued.length) }) + ' · ' + queued.join(', ')),
                    // 队列里等着的条目多半是因为「还有会话在跑」才没装上。给一条
                    // 明说的出路：用户自己承担风险时可以不排队，直接装。
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'pd-jobbar-force',
                        title: t('queueForceHint'),
                        onClick: async () => {
                          try {
                            await request('/queue/clear', {});
                          } catch (error) {
                            void error;
                          }
                          setQueued([]);
                          setQueuedRaw([]);
                          await applyUpdates(queued, true);
                        },
                      },
                      t('queueForce'),
                    ),
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'pd-jobbar-cancel',
                        onClick: async () => {
                          // 队列持久化在宿主 queue.json：只清内存那份的话，5 秒后
                          // /job 轮询又把它原样带回来，「清空队列」看着像失灵。
                          try {
                            await request('/queue/clear', {});
                          } catch (error) {
                            void error;
                          }
                          setQueued([]);
                        },
                      },
                      t('queueClear'),
                    ),
                  )
                : null,
          ),
          view === 'skills'
            ? skillsStats
            : tab === 'updates'
              ? null
              : h(
                'div',
                { className: 'pd-stats' },
                statItem('all', [h('b', { key: 'n' }, String(counts.total)), ' ' + t('unitPlugins')]),
                statItem('enabled', [t('on') + ' ', h('b', { key: 'n' }, String(counts.on))]),
                statItem('disabled', [t('off') + ' ', h('b', { key: 'n' }, String(counts.off))]),
                statItem('auto', [t('auto') + ' ', h('b', { key: 'n' }, String(counts.auto))]),
                visibleCount === counts.total
                  ? null
                  : h('span', null, t('shown') + ' ', h('b', null, String(visibleCount))),
                h('input', {
                  className: 'pd-input',
                  type: 'search',
                  value: query,
                  placeholder: t('search'),
                  onChange: (event) => setQuery(event.target.value),
                }),
              ),
          toast !== null ? h('div', { className: 'pd-toast pd-toast-' + toast.kind }, toast.text) : null,
          bulkAsk !== null
            ? h(
                'div',
                { className: 'pd-confirm' },
                h(
                  'div',
                  { className: 'pd-confirm-text' },
                  h('b', null, t(bulkAsk.enabled ? 'bulkConfirmOn' : 'bulkConfirmOff', { n: bulkAsk.total })),
                  bulkAsk.save === true ? h('span', { className: 'pd-hint' }, t('bulkConfirmSave')) : null,
                ),
                h(
                  'div',
                  { className: 'pd-confirm-act' },
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'pd-btn pd-btn-sm pd-btn-primary',
                      onClick: () => doBulk(bulkAsk),
                    },
                    t('bulkConfirmOk'),
                  ),
                  h(
                    'button',
                    {
                      type: 'button',
                      className: 'pd-btn pd-btn-sm pd-btn-quiet',
                      onClick: () => setBulkAsk(null),
                    },
                    t('bulkCancel'),
                  ),
                ),
              )
            : null,
          bulkRun !== null
            ? h(
                'div',
                { className: 'pd-toast pd-toast-ok pd-toast-busy' },
                h('span', { className: 'pd-spin' }),
                t('runningBulk', { n: bulkRun.finished, total: bulkRun.total }) +
                  (bulkRun.current ? ' · ' + bulkRun.current : '') +
                  (bulkRun.guarded > 0 ? ' · ' + t('withGuarded', { n: bulkRun.guarded }) : ''),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'pd-btn pd-btn-sm pd-btn-quiet',
                    disabled: bulkRun.cancelled === true,
                    onClick: () => {
                      request('/bulk', { cancel: true }).then(load, load);
                    },
                  },
                  bulkRun.cancelled === true ? t('stopping') : t('stop'),
                ),
              )
            : null,
          view === 'skills'
            ? skillsPanel
            : tab === 'updates'
            ? h('div', null, installPanel, updatePanel)
            : groups.length === 0
              ? h('div', { className: 'pd-empty' }, t('empty'))
              : groups.map(groupNode),
          view === 'skills'
            ? null
            : h(
                'div',
                { className: 'pd-foot' },
                t('persisted') + ' ' + data.statePath + (data.storage === 'memory' ? ' ' + t('memoryOnly') : ''),
              ),
            ),
          ),
        );
      }

      return Dashboard;
    }
    return {
      inject: ['slots', 'locale', 'layout'],
      apply(ctx) {
        const Dashboard = makeDashboard(ctx);

        ctx.effect(() => ctx.locale.register(NS, 'en', DICT.en));
        ctx.effect(() => ctx.locale.register(NS, 'zh', DICT.zh));

        ctx.slots.inject('sidebar.panellist', () =>
          ctx.slots.register(
            {
              name: 'sidebar.panellist',
              id: PANEL_ID,
              order: 25,
              label: () => DICT[pickLocale(ctx)].title,
            },
            SidebarIcon,
          ),
        );

        ctx.slots.inject('main', () =>
          ctx.slots.register({ name: 'main', key: PANEL_ID }, Dashboard),
        );
      },
    };
  },
});
