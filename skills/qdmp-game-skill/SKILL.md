---
name: qdmp-game-skill
description: 按需求新建或迭代原创千岛 EMG 小游戏，评估技术栈变更，从微信小游戏源码导入，构建校验、扫码调试和验收。支持 Canvas 2D、PixiJS CanvasRenderer 及 WebGL 可选 2D 兼容。普通页面小程序交给 qdmp-skill。
---

# 千岛小游戏开发

统一使用 qdmp-cli。Kit 负责选型、运行时、构建与校验，模板只提供空架构。开发者按需求实现玩法。只交付千岛 EMG。

## 先识别入口

- **从零新建**。读[选型边界](references/routing.md)，核对横竖屏、触控、目标、计时、失败条件、引擎与禁止项。执行 `qdmp game doctor`、`qdmp game plan "<完整需求>"`。确认 Kit API 1、模板 schema 2、loader EMG。带签名渠道的 CLI 会按需取得组件。刷新用 `qdmp game doctor --refresh`。签名、版本或摘要不匹配时停止，不跳过校验。选型符合约束后执行 `qdmp game init "<新目录>" "<完整需求>"`。仅在用户指定或确认时传 `--template <id>`。
- **迭代更新**。先用 `qdmp game inspect "<目录>"` 核对实际模板、锁、源码和资源。按[迭代判断](references/routing.md)评估能力差距。能满足时原地增量实现。确需更换架构时说明代价，确认后在新目录实现并回归。禁止在原目录重复 init、修改模板锁绕过检查或自动跨模板迁移。
- **已有微信代码**。区分小游戏与普通页面小程序。按[微信小游戏导入](references/wechat-import.md)先扫描再导出独立 EMG 工程，在导出目录继续开发。不要覆盖原工程或复用微信 AppID。
- **只查已有平台版本或体验码**。按[体验版与真机验收](references/experience.md)先执行 `qdmp experience --current --json`，跳过新建和重建。

## 实现、验收与交付

1. 轻量触控优先 Canvas 2D，精灵和节点层级优先 PixiJS。WebGL 投影玩法允许 2D 时，实现共享规则与独立兼容绘制，显示实际模式。Android 真机已验证前两种和 2D 兼容路径。原生 WebGL 仍需目标设备验证，暂不新建 Cocos。
2. 读[性能与资源管理](references/performance.md)。新建工程在 `source/runtime/play.js` 实现首局、结束和重开，登记素材。导入工程保留原有入口和玩法。空架构通过编译后仍需完成用户需求。
3. 按[EMG 配置与版本包](references/emg.md)执行 `qdmp game build "<目录>"` 和 `qdmp game verify "<目录>"`。显式构建会按签名清单自动更新兼容的 Kit。记录 `reports/build.json` 的 `kitVersion` 和产物摘要，按该版本校验、调试和上传。修改后重建并重新验收。按[最终 ZIP 和超限优化流程](references/performance.md#按最终-zip-判断是否可以部署)处理包体。本地构建和校验保留超限产物。局域网调试超限只提示，继续出码。上传包达到 80% 且未达上限时在登记成功后提示优化。达到上限停止上传，清理后仍超限时创建子 Agent 分析架构，压缩与删除旧资源分别征求用户决定。交付 `dist/qiandao.zip`、操作说明、[验收结果及未测项](references/acceptance.md)。保留源码和 `frontend/dist`。
4. 调试或部署前核对千岛 EMG 应用、环境和权限。新绑定或切换 AppID 后重建并校验。局域网调试、上传、设置体验版和发布分别按授权执行。后端、OSS、登录和平台操作沿用 qdmp-skill 的授权和业务接口核验流程。
