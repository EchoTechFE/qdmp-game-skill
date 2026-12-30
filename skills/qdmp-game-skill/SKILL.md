---
name: qdmp-game-skill
description: 新建或迭代原创千岛小游戏，选择或更新 Canvas 2D、PixiJS、WebGL 技术栈，导入微信小游戏源码。用于 qdmp game 命令、EMG 工程（loader=EMG）和微信小游戏（compileType=game，或未声明类型且有 game.json 和 game.js/game.ts）。涵盖构建校验、局域网真机调试、体验版查询与补码、上传和验收。普通 EMP 页面小程序不适用。
---

# 千岛小游戏开发

统一使用 qdmp-cli。Kit 负责选型、运行时、构建与校验，模板只提供空架构。开发者按需求实现玩法。只交付千岛 EMG。

**默认交付真机调试码。** 新建、迭代或导入并完成可玩小游戏后，构建校验通过就直接启动千岛局域网真机调试，展示 `/minigame` 二维码并保持服务运行。默认不生成 HTML，不启动网页预览服务，不打开本地浏览器。只有用户明确要求网页试玩时才额外提供。用户只要代码、空架构、构建校验、指定体验版或明确跳过调试时，按指定范围执行。

## 检查游戏 Skill 更新

进入小游戏任务时，先在当前宿主执行一次下列命令。将占位符换成实际绝对路径和宿主名，保留本会话读取的版本。只读检查、用户要求不更新时改用 `diagnose`，明确离线或已在处理升级时跳过。

```sh
node "<Skill 目录>/scripts/ensure-current.mjs" ensure --host <host> --skill-dir "<Skill 目录>" --loaded-version 0.0.5
```

- 宿主取 `codex`、`claude-code`、`qoder` 或其他 IDE 的 `generic`。只维护当前加载的用户级游戏 Skill。保留工程源码、其他宿主、其他 Skill、CLI、Kit 和模板。
- 只选官方 GitHub 已发布的最高稳定版。返回 `updated` 或 `reload_required` 时，说明磁盘版本，提醒重载插件或开启新会话。仅 `active: true` 表示当前会话已使用该版本。不要反复升级。
- 遇到本地修改、固定版本或不支持的插件渠道时保留原安装。网络失败时说明检查未完成，继续使用当前可用版本。只读诊断不安装或切换版本。

## 先识别入口

先看用户指定的目标和工程根目录。已有千岛工程核对 `qdmp-config.json` 和 `frontend/qdmp.json` 中声明的 loader。EMG 保留游戏入口，跳过 EMP 迁移。EMP 页面即使使用 Canvas、WebGL 或含有游戏素材，也不进入小游戏流程。身份冲突时先核对目录和应用，禁止修改 loader 来绕过检查。

- **从零新建**。读[选型边界](references/routing.md)，核对横竖屏、触控、目标、计时、失败条件、引擎与禁止项。执行 `qdmp game doctor`、`qdmp game plan "<完整需求>"`。确认 Kit API 1、模板 schema 2、loader EMG。CLI 按需从 npm 下载 Kit，新建时使用 Git 从 GitHub 拉取空模板。联网刷新用 `qdmp game doctor --refresh`。版本或完整性校验失败时停止，不跳过校验。选型符合约束后执行 `qdmp game init "<新目录>" "<完整需求>"`。仅在用户指定或确认时传 `--template <id>`。
- **迭代 EMG 工程**。已有 Kit 工程先用 `qdmp game inspect "<目录>"` 核对模板、锁、源码和资源。按[迭代判断](references/routing.md)评估能力差距。能满足时原地增量实现。确需更换架构时说明代价，确认后在新目录实现并回归。禁止在原目录重复 init、修改模板锁绕过检查或自动跨模板迁移。
- **已有微信代码**。按[微信小游戏导入](references/wechat-import.md)核对 `compileType` 和游戏入口。只对微信小游戏执行 `qdmp game inspect`。只要求评估时到此为止，要求导入时再导出独立 EMG 工程。保留原工程，不复用微信 AppID。
- **调试与体验版**。区分[局域网调试](references/emg.md)和[体验版扫码](references/experience.md)。只查当前版本、补码或复测现有体验版时，优先使用 `qdmp experience --current --json`，无需新建、重建、上传或切换版本。切换已有版本、上传新代码分别按授权执行。

## 实现、验收与交付

1. 轻量触控优先 Canvas 2D，精灵和节点层级优先 PixiJS。WebGL 投影玩法允许 2D 时，实现共享规则与独立兼容绘制，显示实际模式。Android 真机已验证前两种和 2D 兼容路径。原生 WebGL 仍需目标设备验证，暂不新建 Cocos。
2. 读[性能与资源管理](references/performance.md)。新建工程在 `source/runtime/play.js` 实现首局、结束和重开，登记素材。导入工程保留原有入口和玩法。空架构通过编译后仍需完成用户需求。
3. 按[EMG 配置与版本包](references/emg.md)执行 `qdmp game build "<目录>"` 和 `qdmp game verify "<目录>"`。显式构建会从 npm 自动更新兼容的 Kit。记录 `reports/build.json` 的 `kitVersion` 和产物摘要，按该版本校验、调试和上传。修改后重建并重新验收。按[最终 ZIP 和超限优化流程](references/performance.md#按最终-zip-判断是否可以部署)处理包体。本地构建和校验保留超限产物。局域网调试超限只提示，继续出码。上传包达到 80% 且未达上限时在登记成功后提示优化。达到上限停止上传，清理后仍超限时创建子 Agent 分析架构，压缩与删除旧资源分别征求用户决定。交付 `dist/qiandao.zip`、操作说明、[验收结果及未测项](references/acceptance.md)。保留源码和 `frontend/dist`。
4. 调试或部署前核对千岛 EMG 应用、环境和权限。新绑定或切换 AppID 后重建并校验。有已确认的目标且具备开发权限时直接调试。上传、设置体验版、提审和发布分别需要用户授权。仅在任务涉及后端、OSS 或平台服务时，按当前 CLI 和平台接口契约核实登录账号、应用权限与授权范围。不要为此启动普通页面工程的迁移或部署。
5. 按[真机调试步骤](references/acceptance.md#默认真机调试)在游戏根目录执行 `qdmp debug --no-build`。使用支持小游戏入口的 qdmp-cli 0.1.57 或以上版本。校验 `ready`、链接和游戏包后，在回复中直接展示调试二维码，说明手机与电脑需在可互访的局域网。不要用体验版代替本次构建，也不要把出码或本机下载记作真机通过。
