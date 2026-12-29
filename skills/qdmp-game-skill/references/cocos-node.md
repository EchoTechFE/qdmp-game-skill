# Cocos 节点小游戏的生成和复测

适用于 `cocos-node`。使用 Creator 3.8.8 的 cc.Node、父子层级、坐标和事件。千岛走 EMG 入口的 2D Canvas，微信走小游戏入口。需要 Director、完整场景、预制体或物理的需求按选型边界处理。

## 生成之前

- Kit 不分发 Creator 导出核心。新建工程前先确认开发者有权使用该导出。将 `QDMP_COCOS_ENGINE` 指向本地 Creator 3.8.8 微信构建中的 `cocos-js/_virtual_cc-*.js` 具体文件或已验收的 `engine.js` 快照，使用绝对路径。只接受与适配器摘要匹配的版本。确认 `doctor` 返回 `cocos.available=true`。缺少时说明所需文件，其余三类架构可独立使用。不要把导出文件放入工具仓库。
- 随游戏保留 LICENSE.md，发布前分别核对[引擎许可](https://github.com/cocos/cocos-engine/blob/v3.8.8/LICENSE.md)与[编辑器条款](https://github.com/cocos/cocos-engine/blob/v3.8.8/licenses/EDITOR_license_and_terms_en.txt)。

- 执行 `qdmp game doctor`。确认 `cocos.compatibility` 等于模板仓库 catalog.json 中的 `templates["cocos-node"].compatibility`，本版为 `creator-3.8.8-node-v2`。检查 `cocos.engineSha256` 存在。缺少字段时先更新执行库与模板，检查环境变量是否指向旧检出。只看 Kit API 1 无法区分修复前后的版本。
- 创建工程后执行 `qdmp game inspect <目录>`。核对新工程 template.lock.json 和构建后 reports/build.json 中的 compatibility、engineSha256 与 doctor 一致。构建和校验失败时保留原产物，查明原因再继续调试。
- 已有工程保留自己的源码快照。只升级 Kit 不会更新该快照。先对比 source/runtime/engine.js 与 用已授权导出新建的临时工程快照，保留自定义修改。旧版无自定义改动时仅更新引擎文件并复核 play.js 的初始化检查。涉及定制适配器时在 Kit 内合并、回归并登记新摘要。不要用新工程覆盖原目录、手改锁或直接改 dist。

## 必须保留的行为

- 由 Kit 在模块内部提供微信兼容对象。环境没有方向监听接口时也能注册 Creator 的 onDeviceOrientationChange 回调。实际尺寸和触控由小游戏入口处理，不修改宿主全局 wx、qd 或 window。
- 允许 getSystemInfoSync 缺失、抛错或只返回部分信息。按需读取设备、应用和窗口接口。保证 platform、system、language 为非空字符串，平台未知时保留未知值，不伪装为 Android。
- 在 source/runtime/play.js 中创建节点、事件和绘制逻辑，按需增加模块。保留本地生成的 engine.js。
- 引擎加载失败时核对实际适配器、引擎摘要和宿主能力。

## 测试和交付

1. 用 game doctor 和 game inspect 核对兼容版本。
2. 对实际工程执行 build、verify 和[双端验收](acceptance.md)，检查首帧、触控、节点事件、后台恢复和资源释放。
