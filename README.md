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

安装本仓库的 `qdmp-game-skill` 和支持 `qdmp game` 的 `qdmp-cli`。CLI 按需从 npm 下载 Kit，使用 Git 通过 HTTPS 浅克隆 GitHub 上的空模板，并缓存已校验的组件。新建工程需要 Git。无需单独安装 Kit 或模板。可以直接指定 `$qdmp-game-skill` 查询已有 EMG 工程的体验码。

显式构建时自动选择兼容的新版 Kit。已有产物的校验、调试和上传沿用构建报告中的版本。模板更新仅用于后续新建，已有工程保留自己的源码和模板锁。具体规则见[迭代判断](skills/qdmp-game-skill/references/routing.md)。

```sh
qdmp game doctor
qdmp game plan "<完整需求>"
qdmp game init ./my-game "<完整需求>"
# 在 source/runtime/play.js 实现首局、结算和重开，按需登记 resources.json
qdmp game build ./my-game
qdmp game verify ./my-game
```

## 安装和更新游戏 Skill

在 Codex 中执行以下命令安装官方市场插件。安装后重新加载插件或开启新会话。

```sh
codex plugin marketplace add https://github.com/EchoTechFE/qdmp-game-skill.git
codex plugin add qdmp-game-skill@qdmp-game-marketplace
```

从 v0.0.2 起，进入小游戏任务时检查本仓库正式 Release。已使用 v0.0.1 的用户需要先升级一次。已添加官方市场的 Codex 用户执行以下命令，独立安装用户可用新版的更新脚本指定旧目录，或通过原安装工具升级。

```sh
codex plugin marketplace upgrade qdmp-game-marketplace
codex plugin add qdmp-game-skill@qdmp-game-marketplace
```

更新只作用于当前宿主的用户级独立 Skill 或未固定版本的 Codex 官方市场插件。Claude Code 和 Qoder 的独立安装支持自动更新，插件安装由对应宿主管理。保留本地修改和项目级副本。检测失败可继续使用原版本。磁盘更新后重载会话生效。

独立安装在 `~/.codex/skills/qdmp-game-skill` 时可只读查询。自定义 `CODEX_HOME` 时使用相应路径。

```sh
node "$HOME/.codex/skills/qdmp-game-skill/scripts/ensure-current.mjs" diagnose --host codex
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
  C --> L[交付本地 EMG 包和验收记录]
  L -->|需要调试或部署| O[核对目标 EMG 身份和权限<br/>绑定后重新构建校验]
  O --> S{入口、身份和单主包结构正确}
  S -->|否| T[停止分发，修正后重建]
  T --> C
  S -->|授权局域网调试| J[debug 超限仅提示，继续出码]
  J --> M[扫码并记录实际渲染器]
  S -->|授权上传| U{最终版本 ZIP 小于有效上限}
  U -->|否| Z[停止上传，优化后重建]
  Z --> C
  U -->|是| A1[上传并登记开发版本<br/>占用达到 80% 时登记成功后提示优化]
```

- [迭代选型](skills/qdmp-game-skill/references/routing.md)以现有技术栈能否实现新需求为依据。CLI 不自动迁移模板。
- [微信小游戏导入](skills/qdmp-game-skill/references/wechat-import.md)保留原工程，后续在导出目录操作。只交付千岛 EMG。
- [资源与性能](skills/qdmp-game-skill/references/performance.md)涵盖首局、离线资源、触控和包体。部署时区分[应用预检、构建校验与实际版本包](skills/qdmp-game-skill/references/emg.md)。
- 只需核对已有版本或生成体验码时直接使用[体验版流程](skills/qdmp-game-skill/references/experience.md)。调试、上传、设置体验版和发布分别按授权执行。

## 分发边界

技能与插件从受版本控制的文件打包。只分发通用指引和插件元数据。验收工程、业务规则、素材、应用身份、二维码、设备日志与构建产物均保留在独立工作区。
