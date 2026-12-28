# 选型边界

由 CLI 的 plan 决定初选。先排除用户禁用和未验证的能力，再遵循明确选择。技术描述矛盾时先澄清。缺少明确选择时，空间投影优先 WebGL，节点事件和切轨优先 Cocos 节点，分层精灵优先 PixiJS，其他轻量触控优先 Canvas 2D。单看对象数量不能推断需要 WASM。

| 模板 ID | 使用依据 | 千岛入口 | 需要确认 |
| --- | --- | --- | --- |
| canvas2d | 接雨滴、避礁、棋盘、轻触益智 | 原生 Furina game | 单主包，按游戏窗口缩放，离屏失败回退到直接绘制 |
| webgl | 透视、相机、着色器、飞行过门、叠塔 | Furina game WebGL | 只用 WebGL 1 特性。Android 16 上 EMG 原版创建上下文失败。新版按实验方案处理，记录主画布或离屏 WebGL 以及实际可见结果。没有完整 3D 模型管线 |
| pixi | 分层河岸、八方向动画、密集弹幕、图集、跑酷、萤火护送 | Furina game 2D Canvas | PixiJS 7.4.3 CanvasRenderer 需要离屏画布。未开放 Pixi WebGLRenderer |
| cocos-node | 道岔切轨、节点树、节点事件 | Furina game 2D Canvas | [Cocos 兼容与回归](cocos-node.md)要求 Creator 3.8.8 cc.Node 管理层级和事件，游戏画布绘制。不能直接导入完整场景、预制体、物理或 Director |

四个模板共用 game.js 入口及 wx.createCanvas()，千岛以 EMG 运行。禁用 EMP 页面、web-view、外部 H5 和远程脚本。请求必须走 EMP 页面时先解释差异。游戏选型只代表可构建，设备结论按实际 EMG 测试记录。

Unity、HEngine、WASM、WebGPU、强制 WebGL 2、分包、插件、Worker 和完整 Creator 项目尚未开放。明确指定这些能力时不能静默降级。特别区分单纯需要 cc.Node 和需要编辑器场景的需求。涉及已实现技术但玩法不匹配时，选中模板后仍需定制代码。
