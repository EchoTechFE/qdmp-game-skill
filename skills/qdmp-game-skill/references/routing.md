# 选型边界

由 CLI 的 plan 决定初选。先排除用户禁用和未验证的能力，再遵循明确选择。技术描述矛盾时先澄清。缺少明确选择时，飞船过门优先 Canvas 2D，明确要求三维、着色器或 WebGL 时选择实验渲染路径，节点事件和切轨优先 Cocos 节点，分层精灵优先 PixiJS，其他轻量触控优先 Canvas 2D。单看对象数量不能推断需要 WASM。

| 模板 ID | 使用依据 | 千岛入口 | 需要确认 |
| --- | --- | --- | --- |
| canvas2d | 接雨滴、避礁、棋盘、飞船过门、2D 叠塔 | 原生 Furina game | 单主包，按游戏窗口缩放，离屏失败回退到直接绘制 |
| webgl | 透视、相机、着色器、明确要求 WebGL 的飞行过门、立体叠塔 | Furina game WebGL | 只用 WebGL 1 特性。Android 16 上 EMG 原版创建上下文失败。新版按实验方案处理，记录主画布或离屏 WebGL 以及实际可见结果。没有完整 3D 模型管线 |
| pixi | 分层河岸、八方向动画、密集弹幕、图集、跑酷、萤火护送 | Furina game 2D Canvas | PixiJS 7.4.3 CanvasRenderer 需要离屏画布。未开放 Pixi WebGLRenderer |
| cocos-node | 道岔切轨、节点树、节点事件 | Furina game 2D Canvas | [Cocos 兼容与回归](cocos-node.md)要求 Creator 3.8.8 cc.Node 管理层级和事件，游戏画布绘制。不能直接导入完整场景、预制体、物理或 Director |

四个模板共用 game.js 入口及 wx.createCanvas()，千岛以 EMG 运行。禁用 EMP 页面、web-view、外部 H5 和远程脚本。请求必须走 EMP 页面时先解释差异。游戏选型只代表可构建，设备结论按实际 EMG 测试记录。

Unity、HEngine、WASM、WebGPU、强制 WebGL 2、分包、插件、Worker 和完整 Creator 项目尚未开放。明确指定这些能力时不能静默降级。特别区分单纯需要 cc.Node 和需要编辑器场景的需求。涉及已实现技术但玩法不匹配时，选中模板后仍需定制代码。

《穿越光门》默认使用 gate-flight 和 Canvas 2D，同一套投影几何、移动、计分与漏门规则分别适配两个渲染器。不要在低能力设备上先申请 WebGL 再尝试改用同一画布。用户要求 WebGL 1 且排除 WebGL 2 时保留明确的版本约束。明确指定 GPU 技术时先提示 Android EMG 风险，避免暗自替换。接雨滴等限时游戏要核对速度、生成间隔、下落时间和可达目标。不可达时解释原因并调整规则或征得用户同意再改目标。
