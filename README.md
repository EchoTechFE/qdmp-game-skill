# 千岛小游戏 Skill

[qdmp-game-skill](skills/qdmp-game-skill/SKILL.md) 独立处理千岛小游戏的新建、迭代、微信小游戏导入、真机调试和体验版管理。已有 EMG 工程保留游戏入口。普通 EMP 页面和微信页面小程序沿用各自的开发流程。

## 当前能力

| 组件 | 分工 |
| --- | --- |
| qdmp-game-skill | 识别工程、判断需求与技术约束、指导实现和验收 |
| qdmp-cli | 提供命令、按需获取 Kit 和模板、检查应用身份和分发包 |
| qdmp-game-kit | 选型、适配引擎、转换微信小游戏、构建并校验 EMG |
| qdmp-game-template | 提供三个空架构及空白配置 |

2026-12-29 在 Android 16、千岛 6.74.0、SDK 10063 上完成局域网扫码。Canvas 2D、PixiJS CanvasRenderer 及 WebGL 架构的 **2D 兼容路径**均可玩。原生 WebGL 和 iOS 真机仍待验证。详见[验收范围](skills/qdmp-game-skill/references/acceptance.md)和[选型边界](skills/qdmp-game-skill/references/routing.md)。暂不开放 Cocos 新建。

## 快速开始

安装本仓库的 `qdmp-game-skill` 和 `qdmp-cli` 0.1.57 或以上版本。CLI 按需从 npm 下载 Kit，使用 Git 通过 HTTPS 浅克隆 GitHub 上的空模板，并缓存已校验的组件。新建工程需要 Git。无需单独安装 Kit 或模板。独立安装时可直接指定 `$qdmp-game-skill` 查询已有 EMG 工程的体验码。

显式构建时自动选择兼容的新版 Kit。已有产物的校验、调试和上传沿用构建报告中的版本。模板更新仅用于后续新建，已有工程保留自己的源码和模板锁。具体规则见[迭代判断](skills/qdmp-game-skill/references/routing.md)。

```sh
qdmp game doctor
qdmp game plan "<完整需求>"
qdmp game init ./my-game "<完整需求>"
# 在 source/runtime/play.js 实现首局、结算和重开，按需登记 resources.json
qdmp game build ./my-game
qdmp game verify ./my-game
```

通过 Skill 生成可玩小游戏后，默认按[真机调试步骤](skills/qdmp-game-skill/references/acceptance.md#默认真机调试)在已确认的 EMG 测试应用上启动 `qdmp debug --no-build`，展示 `/minigame` 调试码。手机与电脑接入可互访的局域网后，用千岛 App 扫码。没有已确认的 AppID 时先确认目标，绑定后重建校验。默认不生成 HTML 或打开本地浏览器。单独调用 CLI 的构建或校验命令不会启动调试服务。

## 安装和更新游戏 Skill

仓库名和技能名都是 `qdmp-game-skill`。从 v0.0.3 起，三个宿主的插件名统一为 `qdmp-game`，市场名仍为 `qdmp-game-marketplace`。在同一个宿主中只启用一种安装方式。

| Codex 安装方式 | 技能列表中的名称 | 适用情况 |
| --- | --- | --- |
| 独立安装 | `qdmp-game-skill` | 直接用短名调用 |
| 市场插件 | `qdmp-game:qdmp-game-skill` | 通过 Codex 管理插件，前缀是插件名 |

### 独立安装

下载 [v0.0.4 独立版 ZIP](https://github.com/EchoTechFE/qdmp-game-skill/releases/download/v0.0.4/qdmp-game-skill-v0.0.4.zip)，解压后将整个 `qdmp-game-skill` 目录放到 `${CODEX_HOME:-$HOME/.codex}/skills/`。不要覆盖已有目录。

也可使用 Git 和 Node.js 从正式标签安装。以下命令遇到已存在的目标目录或链接会停止。

```sh
git clone --depth 1 --branch v0.0.4 https://github.com/EchoTechFE/qdmp-game-skill.git qdmp-game-release &&
cd qdmp-game-release &&
node scripts/check-release-version.mjs v0.0.4 &&
dest="${CODEX_HOME:-$HOME/.codex}/skills/qdmp-game-skill" &&
mkdir -p "$(dirname "$dest")" &&
mkdir "$dest" &&
git archive HEAD:skills/qdmp-game-skill | tar -xf - -C "$dest"
```

### 市场安装

```sh
codex plugin marketplace add https://github.com/EchoTechFE/qdmp-game-skill.git
codex plugin add qdmp-game@qdmp-game-marketplace
codex plugin list --marketplace qdmp-game-marketplace --json
```

确认新插件的 `installed` 和 `enabled` 都为 `true`。安装后新开会话，按上表核对技能名称。若列表未刷新，重启 Codex。

### 从 v0.0.1 或 v0.0.2 迁移

旧更新器会核对旧插件名，跨过这次改名需手动迁移一次。先备份本地改动，固定版本的用户可保留原安装。

- **原 Codex 市场用户**可先安装独立版，再移除旧插件。若继续使用市场，先移除旧插件，再升级市场并安装新插件。移除会清理旧插件缓存。
- **原独立安装用户**先把旧目录备份到宿主扫描目录以外，再按独立安装步骤安装。验证后自行保留或清理备份。
- **Claude Code 和 Qoder 市场用户**通过宿主移除旧插件、刷新市场并安装 `qdmp-game@qdmp-game-marketplace`。

继续使用 Codex 市场时执行以下命令。切换到独立版的用户只执行第一条。

```sh
codex plugin remove qdmp-game-skill@qdmp-game-marketplace
codex plugin marketplace upgrade qdmp-game-marketplace
codex plugin add qdmp-game@qdmp-game-marketplace
```

后续更新只作用于当前宿主的用户级独立 Skill 或未固定版本的 Codex 官方市场插件。Claude Code 和 Qoder 的独立安装支持自动更新，插件安装由对应宿主管理。保留本地修改和项目级副本。检测失败可继续使用原版本。磁盘更新后重载会话生效。

独立安装可只读查询版本。

```sh
node "${CODEX_HOME:-$HOME/.codex}/skills/qdmp-game-skill/scripts/ensure-current.mjs" diagnose --host codex
```

## 从需求到交付

```mermaid
flowchart TD
  A{识别工程与需求} -->|0 → 1 新建小游戏| N[doctor 检查组件<br/>plan 按完整需求选型]
  A -->|查询已有小游戏体验码| V1[experience --current 只读查询]
  A -->|1 → 2 迭代| I[inspect 核对模板锁、引擎与已有改动]
  A -->|已有微信源码| W{确认工程类型}
  W -->|页面小程序| P[保留页面工程，跳过小游戏导入]
  W -->|小游戏| X[inspect 扫描依赖与宿主 API]
  X --> Y{能否静态转换}
  Y -->|否| F[保留原工程，适配后重新扫描]
  F --> X
  Y -->|是| G[game build --output 导出独立 EMG 工程]
  I --> Q{当前技术栈能否满足新需求}
  Q -->|能| E[在原工程迭代，保留锁和用户改动]
  Q -->|不能| R[重新 plan，说明差距、成本和真机风险]
  R -->|确认另建| N
  R -->|未确认或能力未开放| H[保留原工程，说明可行范围]
  N --> V{选型符合约束}
  V -->|否| H
  V -->|是| B[init 在新目录创建空架构]
  B --> D[实现玩法与资源]
  E --> D
  G --> D
  D --> C[game build 和 game verify]
  C --> L[保留本地 EMG 包和校验记录]
  L -->|默认真机调试| O[核对目标 EMG 身份和权限<br/>绑定后重新构建校验]
  O --> S{入口、身份和单主包结构正确}
  S -->|否| T[停止分发，修正后重建]
  T --> C
  S -->|默认| J[debug --no-build 启动调试并展示小游戏二维码]
  J --> M[保持服务运行，等待设备回连和扫码反馈]
  S -->|授权上传| U{最终版本 ZIP 小于有效上限}
  U -->|否| Z[停止上传，优化后重建]
  Z --> C
  U -->|是| A1[上传并登记开发版本<br/>占用达到 80% 时登记成功后提示优化]
```

- [迭代选型](skills/qdmp-game-skill/references/routing.md)以现有技术栈能否实现新需求为依据。CLI 不自动迁移模板。
- [微信小游戏导入](skills/qdmp-game-skill/references/wechat-import.md)保留原工程，后续在导出目录操作。只交付千岛 EMG。
- [资源与性能](skills/qdmp-game-skill/references/performance.md)涵盖首局、离线资源、触控和包体。部署时区分[应用预检、构建校验与实际版本包](skills/qdmp-game-skill/references/emg.md)。
- 只需核对已有版本或生成体验码时直接使用[体验版流程](skills/qdmp-game-skill/references/experience.md)。上传、设置体验版和发布分别按授权执行。

## 分发边界

技能与插件从受版本控制的文件打包。只分发通用指引和插件元数据。验收工程、业务规则、素材、应用身份、二维码、设备日志与构建产物均保留在独立工作区。

## 发布与补跑

1. 同步更新 `RELEASE_NOTES.md`、三个宿主的插件版本、Skill 版本和摘要、安装链接和示例版本。在仓库根目录运行 `node scripts/check-release-version.mjs vX.Y.Z`，替换为计划发布的标签。
2. 先合入 `main`，在 [Actions](https://github.com/EchoTechFE/qdmp-game-skill/actions/workflows/publish-qdmp-game-release.yml) 确认目标提交的预检和 ZIP 校验通过。PR 和主分支推送只校验。
3. 单独推送正式标签。使用已通过预检的提交，不要把新工作流和首个版本标签一起推送。

```sh
git fetch origin main
tag=vX.Y.Z  # 替换为本次正式版本
git tag "$tag" origin/main &&
git push origin "refs/tags/$tag"
```

正式标签匹配 `vX.Y.Z` 时，工作流复核提交归属、市场内容和版本，创建 GitHub 正式 Release 并附上独立版 ZIP。发布后核对 Release、附件和更新检测结果。需要演练标签触发时，可在对应提交上使用 `vX.Y.Z-check`，只做校验，不创建 Release。

若正式标签已推送却没有运行记录，在 Actions 里选择 **Publish QDMP Game Skill → Run workflow**，从 `main` 运行并填写已有的正式标签。默认只校验。确认缺少 Release 后才勾选补发选项。工作流会跳过已有 Release，不覆盖附件。无需删除或移动正式标签。
