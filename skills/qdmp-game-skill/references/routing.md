# 选型边界

根据用户明确指定的技术、禁止项和屏幕方向执行 qdmp game plan。未指定架构时按渲染和交互需求初选。架构与需求冲突时先说明约束，保留已有工程。

| 模板 ID | 使用依据 | 千岛入口 | 需要确认 |
| --- | --- | --- | --- |
| canvas2d | 基础绘制、轻量触控 | Canvas 2D | 绘制开销 |
| webgl | 三维投影、着色器 | WebGL 1 | 真机上下文、首帧和恢复 |
| pixi | 精灵动画、图集、分层滚动 | CanvasRenderer | 离屏画布 |
| cocos-node | 节点层级、事件 | Node 和 2D 画布 | [引擎兼容](cocos-node.md) |

四个模板共用 game.js 入口及 wx.createCanvas()，千岛以 EMG 运行。禁用 EMP 页面、web-view、外部 H5 和远程脚本。请求必须走 EMP 页面时先解释差异。游戏选型只代表可构建，设备结论按实际 EMG 测试记录。

Unity、HEngine、WASM、WebGPU、强制 WebGL 2、分包、插件、Worker 和完整 Creator 项目尚未开放。明确指定这些能力时不能静默降级。特别区分单纯需要 cc.Node 和需要编辑器场景的需求。涉及已实现技术但玩法不匹配时，选中模板后仍需定制代码。

## Android 画布兼容

- PixiJS 使用 renderer.js 返回的 canvasTexture(sheet) 为原生离屏画布创建显式 CanvasResource。先画好纹理再创建精灵。避免依赖 P.Texture.WHITE、自动资源类型识别和 DOM。旧工程先核对自身适配器版本。
- EMG 主画布和离屏均拿不到 WebGL 时，Kit 以 EMG_GL_UNAVAILABLE 区分上下文缺失。仅当需求允许 2D 且主画布可取得 2D 上下文时，在项目的场景工厂捕获该错误并调用独立 2D 绘制入口，明确显示实际模式。着色器、业务代码或渲染层异常须保留原错。不要对强制 WebGL 需求静默降级。
- 用户明确需要独立页面兼容验证时，可另建已授权的 EMP 工程，使用页面内的 WebGL canvas 节点、页面触控与生命周期。资源随包分发，避免外部站点。Three.js 可用于几何与相机矩阵，把绘制交给页面 WebGL。此路径不证明完整 Three.js WebGLRenderer 能力，也不能替代 EMG 上传或验收。确认首帧、像素和交互后独立记录。
