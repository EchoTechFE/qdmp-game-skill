# 历史 Cocos Node 工程

暂不支持新建 Cocos 工程。不要要求普通用户安装 Creator 或提供引擎文件。仅当已有工程包含已验收的引擎快照且对应 Kit 可用时，保留原模板锁，检查现有工程。普通节点与层级需求优先使用 PixiJS。

## 必须保留的行为

- 由 Kit 在模块内部提供微信兼容对象。环境没有方向监听接口时也能注册 Creator 的 onDeviceOrientationChange 回调。实际尺寸和触控由小游戏入口处理，不修改宿主全局 wx、qd 或 window。
- 允许 getSystemInfoSync 缺失、抛错或只返回部分信息。按需读取设备、应用和窗口接口。保证 platform、system、language 为非空字符串，平台未知时保留未知值，不伪装为 Android。
- 在 source/runtime/play.js 中创建节点、事件和绘制逻辑，按需增加模块。保留本地生成的 engine.js。
- 引擎加载失败时核对实际适配器、引擎摘要和宿主能力。

## 测试和交付

1. 用 game doctor 和 game inspect 核对兼容版本。
2. 对实际工程执行 build、verify 和[EMG 验收](acceptance.md)，检查首帧、触控、节点事件、后台恢复和资源释放。
