---
name: qdmp-game-skill
description: 根据一句话创建或迭代原创千岛小游戏，同时交付微信小游戏工程和千岛包。支持识别微信开发者工具中的已有小游戏，检查依赖和宿主兼容性并导出 EMG。适用于触屏玩法、Canvas 2D、小游戏 WebGL、PixiJS CanvasRenderer、Cocos 节点、游戏帧率及媒体加载优化、EMG 开发版上传、体验版二维码、真机验收与运行日志排查。普通业务小程序交给 qdmp-skill。
---

# 千岛小游戏开发

本 Skill 提供需求分析、开发和验收指引。统一使用 qdmp-cli 命令。qdmp-game-kit 负责技术选型、引擎适配、双端构建和校验。qdmp-game-template 只提供空架构。

涉及部署、已有版本切换、体验二维码或真机日志时，先读[体验版与真机验收](references/experience.md)。已有平台版本先用 `qdmp experience --current --json` 只读核对，跳过新建和重建流程。

有用户代码时先查入口和项目类型。微信开发者工具工程先读[微信小游戏导入](references/wechat-import.md)，运行 `qdmp game inspect`，避免用 init 覆盖已有代码。

## 从需求到可玩工程

1. 新项目先读[选型边界](references/routing.md)，执行 `qdmp game doctor` 和 `qdmp game plan "<玩法>"`。本地开发可用 `node /绝对路径/qdmp-cli/index.js` 替代 qdmp。Kit 和模板仓库与 CLI 并列检出。其他位置可设置 QDMP_GAME_KIT 和 QDMP_GAME_TEMPLATES，分别使用已核准仓库的绝对路径。来源校验失败时恢复与 CLI 匹配的检出和锁定依赖，禁止自动信任目录、改摘要或下载同名包。确认 Kit 支持模板目录 schema 2 和 Kit API 1，capabilities.loader 为 EMG。命令缺失时检查当前检出的 CLI，避免误用旧版。
2. 已有项目先运行 `qdmp game inspect "<目录>"`，沿用模板锁、输入、资源和用户改动。不要在原目录重复 init 或跨模板迁移。旧实验工程缺少模板锁时保留原工程和原构建流程。
3. 新建或维护 `cocos-node` 时先读[Cocos 兼容与回归](references/cocos-node.md)，核对适配器版本和引擎摘要。新建前核对选型理由、横竖屏、触摸、计时、目标、失败条件和否定要求。明确指定未开放的能力时说明差距，等待用户选择可行范围。执行 `qdmp game init "<全新目录>" "<玩法>"`。只有用户明确指定或已确认时才传 `--template <id>`。
4. 读[性能与资源管理](references/performance.md)。新工程的 startingPoint 为 scaffold。根据用户需求在 source/runtime/play.js 实现规则、画面和交互，按需拆分模块，登记素材。空画布通过构建只证明架构可用。
5. 执行 `qdmp game build "<目录>"` 与 `qdmp game verify "<目录>"`。检查 reports/build.json，修改后重新构建。按[双端验收](references/acceptance.md)测试，交付游戏路径、操作、两端结果和未测项。

千岛端仅使用 EMG 应用与 game 入口。创建、绑定和打包前读[EMG 配置与版本包](references/emg.md)。EMP 页面测试结果不能作为 EMG 真机验收。需要千岛后端、OSS、登录或平台操作时沿用 qdmp-skill 的授权和业务接口核验流程。局域网调试与上传版本分开处理，未经授权不得上传版本、设置体验版或发布。
