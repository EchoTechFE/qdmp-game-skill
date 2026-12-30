# 千岛小游戏开发 Skill（qdmp-game-skill）

告诉 AI 编程助手你想做什么游戏，`qdmp-game-skill` 会引导助手实现玩法、构建千岛小游戏（EMG），并提供千岛 App 真机调试二维码。你也可以继续开发已有的千岛小游戏，或导入微信小游戏源码。

## 从零开始

把下面这段话发给 AI 编程助手。有想法时可以直接补上，例如「竖屏单手玩，拖动飞船接星星，60 秒后结算」。

> 请阅读 https://open.qiandao.com/docs/minigame/skill.md ，帮我从零开发一款千岛小游戏。先和我确认玩法，没想好时请推荐 3 个方案。开发前必须安装并启用 qdmp-game-skill，缺少 qdmp-cli 或版本不满足要求时直接安装最新版，无需再问我。安装或加载失败时请排查并重试，未解决前暂停开发。实现手机触控、结算和重玩，交付源码和校验通过的游戏包。等我确认小游戏 AppID 后再生成真机调试二维码，暂不上传、提审或发布。

1. **确定玩法**。和助手约定游戏目标、操作方式和结束条件。没有 AppID 也可以先开发和构建。
2. **创建小游戏**。登录[千岛开放平台](https://open.qiandao.com/dashboard)，选择「小游戏 → 新建」，完成实名认证并提交基本资料。已有小游戏可以直接在「基本信息」查看 AppID。
3. **扫码试玩**。确认要调试的小游戏 AppID 后，助手会绑定应用、重新构建并校验。让手机和电脑连接到能互相访问的局域网，保持调试服务运行，用千岛 App 扫描二维码。

扫码调试不会自动上传、提审或发布。只想获取源码和游戏包时，告诉助手「只构建和校验，跳过真机调试」。

## 安装

使用 AI 从零开发时，必须安装并启用 `qdmp-game-skill`。首次使用请准备 Node.js（推荐 22.x 系列的 22.12 或更高版本）、npm 和 Git。缺少 `qdmp-cli`、版本低于 0.1.57 或缺少小游戏命令时，助手默认直接安装最新版，无需另行询问。

```sh
npm install -g qdmp-cli@latest --include=optional
qdmp --version
qdmp game --help
```

助手应检查当前会话是否已加载官方技能。缺少时，使用当前工具的技能安装器，从 [最新正式版](https://github.com/EchoTechFE/qdmp-game-skill/releases/latest) 对应标签下的 `skills/qdmp-game-skill` 目录安装。已安装但未启用时，先启用并重新加载。

安装或加载失败时，按[千岛开放平台开发指南](https://open.qiandao.com/docs/minigame/skill.md)排查网络、路径、依赖和工具的加载状态，修复后重试。问题未解决前暂停开发，不得跳过 Skill。

### 独立安装

从 GitHub Releases 下载 [qdmp-game-skill v0.0.4 独立版 ZIP](https://github.com/EchoTechFE/qdmp-game-skill/releases/download/v0.0.4/qdmp-game-skill-v0.0.4.zip)。

解压后把整个 `qdmp-game-skill` 文件夹放入当前工具的技能目录。以 Codex 为例，默认目录为 `~/.codex/skills/`，设置了 `CODEX_HOME` 时使用 `$CODEX_HOME/skills/`。保留已有安装和本地修改。

新开会话后，在技能列表中选择 `qdmp-game-skill`，或直接描述你的小游戏需求。

<details>
<summary>通过 Codex 插件市场安装</summary>

同一个工具选择一种安装方式即可。市场中的插件标识为 `qdmp-game`，安装后技能列表会显示带插件前缀的 `qdmp-game:qdmp-game-skill`。

```sh
codex plugin marketplace add https://github.com/EchoTechFE/qdmp-game-skill.git
codex plugin add qdmp-game@qdmp-game-marketplace
codex plugin list --marketplace qdmp-game-marketplace --json
```

确认插件已安装并启用，再新开会话。

</details>

## 安装完成后开发与调试

`qdmp-cli` 按需从 npm 获取构建工具 `qdmp-game-kit`，通过 Git 从 [qdmp-game-template](https://github.com/EchoTechFE/qdmp-game-template) 拉取空白模板。无需手动下载模板或安装 Kit。可选架构有 Canvas 2D、PixiJS 和 WebGL。

```sh
qdmp game doctor
qdmp game plan "竖屏拖动飞船接星星，60 秒后结算"
qdmp game init ./my-game "竖屏拖动飞船接星星，60 秒后结算"
```

新建项目只包含空白框架。在 `source/runtime/play.js` 实现开局、游玩、结算和重玩，在 `resources.json` 登记素材，然后构建和校验。

```sh
qdmp game build ./my-game
qdmp game verify ./my-game
```

游戏包位于 `my-game/dist/qiandao.zip`。核对小游戏 AppID 和开发权限，绑定后重新构建校验，在游戏根目录运行 `qdmp debug --no-build` 获取调试二维码。

## 更多用法

- [选择引擎与迭代已有项目](skills/qdmp-game-skill/references/routing.md)
- [导入微信小游戏源码](skills/qdmp-game-skill/references/wechat-import.md)
- [优化资源与包体](skills/qdmp-game-skill/references/performance.md)
- [配置 AppID 和构建版本包](skills/qdmp-game-skill/references/emg.md)
- [真机调试与设备兼容性](skills/qdmp-game-skill/references/acceptance.md)
- [获取体验版二维码](skills/qdmp-game-skill/references/experience.md)
