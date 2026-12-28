# Cocos 节点小游戏的生成和复测

适用于 `cocos-node`。使用 Creator 3.8.8 的 cc.Node、父子层级、坐标和事件。千岛走 EMP 页面内的 2D Canvas，微信走小游戏入口。需要 Director、完整场景、预制体或物理的需求按选型边界处理。

## 生成之前

- 执行 `qdmp game doctor`。确认 `cocos.compatibility` 等于模板仓库 catalog.json 中的 `templates["cocos-node"].compatibility`，本版为 `creator-3.8.8-node-v2`。检查 `cocos.engineSha256` 存在。缺少字段时先更新执行库与模板，检查环境变量是否指向旧检出。只看 Kit API 1 无法区分修复前后的版本。
- 创建工程后执行 `qdmp game inspect <目录>`。核对新工程 template.lock.json 和构建后 reports/build.json 中的 compatibility、engineSha256 与 doctor 一致。构建和校验失败时保留原产物，查明原因再继续调试。
- 已有工程保留自己的源码快照。只升级 Kit 不会更新该快照。先对比 source/runtime/engine.js 与 Kit 的 engines/cocos-node/engine.js，保留自定义修改。旧版无自定义改动时仅更新引擎文件并复核 play.js 的初始化检查。涉及定制适配器时在 Kit 内合并、回归并登记新摘要。不要用新工程覆盖原目录、手改锁或直接改 dist。

## 必须保留的行为

- 由 Kit 在模块内部提供微信兼容对象。环境没有方向监听接口时也能注册 Creator 的 onDeviceOrientationChange 回调。实际尺寸和触控由页面或小游戏入口处理，不修改宿主全局 wx、qd 或 window。
- 允许 getSystemInfoSync 缺失、抛错或只返回部分信息。按需读取设备、应用和窗口接口。保证 platform、system、language 为非空字符串，平台未知时保留未知值，不伪装为 Android。
- 玩法修改放在 play.js、rules.js 和关卡数据中。保留核心工厂、cc.Node、关卡导出、离屏画布及 2D 上下文检查。卸载时解绑节点事件并释放资源。异常时保留阶段、错误文本和可用的行列号。
- 遇到“引擎加载 · not a function”，先记录完整原文与堆栈，区分核心、节点、关卡和画布。历史样例在非 android 平台分支缺少方向回调时复现过同一提示。仅凭提示不能确定故障点。

## 测试和交付

1. 首次使用新版本或修改 Kit、模板、编译器时，在 Kit 仓库安装锁定依赖后运行 `npm test`，再在模板仓库运行 `node --test test/cocos-node.test.mjs`。模板测试会生成临时独立工程，分别加载微信模块与千岛 logic.js。两端都要覆盖 Android、iOS、未知平台和缺字段，宿主均不提供方向监听。验证首帧绘制调用、暂停恢复、切错轨失败、重开后正确切轨并获胜。测试跳过或缺少任一端时标明未测。
2. 对实际交付工程另行执行 build、verify 和[双端验收](acceptance.md)。模板用例通过不等于定制玩法已验收。使用同一构建的独立包扫码，记录包摘要、设备、版本和回连时间。真机确认首帧完整、发车、锁定前切轨生效、锁定后不误切、结算与重开、旋转或尺寸变化、切后台恢复、退出后再次进入。定制玩法替换为对应的节点事件和可见结果。
3. 单独记录每项结果。历史《轨道调度》修复版在 Android 16、千岛 6.74.0、SDK 10063 上确认加载与渲染正常。该次测试未确认独立包切轨、结算或重开，亦未确认微信真机或 iOS。
