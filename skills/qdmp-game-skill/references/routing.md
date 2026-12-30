# 选型边界

根据用户明确指定的技术、禁止项和屏幕方向执行 qdmp game plan。未指定架构时按渲染和交互需求初选。架构与需求冲突时先说明约束，保留已有工程。

| 模板 ID | 使用依据 | 千岛入口 | 需要确认 |
| --- | --- | --- | --- |
| canvas2d | 基础绘制、轻量触控 | Canvas 2D | 绘制开销 |
| webgl | 三维投影、着色器 | WebGL 1 或获准的 2D 兼容 | 记录真机实际渲染器 |
| pixi | 精灵动画、图集、分层滚动、节点与事件 | CanvasRenderer | 离屏画布 |

三个模板共用 game.js 入口及 wx.createCanvas()，千岛以 EMG 运行。禁用 EMP 页面、web-view、外部 H5 和远程脚本。请求必须走 EMP 页面时先解释差异。游戏选型只代表可构建，设备结论按实际 EMG 测试记录。

Cocos、Unity、HEngine、WASM、WebGPU、强制 WebGL 2、分包、插件、Worker 和完整 Creator 项目尚未开放。明确指定这些能力时不能静默降级。旧 Cocos 工程按[历史工程说明](cocos-node.md)处理。涉及已实现技术但玩法不匹配时，选中模板后仍需定制代码。

## 迭代判断

1. `qdmp game inspect "<目录>"` 核对模板、图形后端、方向、资源和源码变更。结合 `template.lock.json`、`game.config.json`、入口代码和上次设备记录，区分选定架构与实际运行路径。
2. 规则、数值、素材或交互变化通常保持原栈。需要图集、节点层级、空间投影或新宿主能力时，用完整需求重跑 `qdmp game plan`，对照现有引擎、兼容分支和设备预算。plan 只给建议，不修改工程。升级 CLI 或 Kit 也不会迁移项目。
3. 原栈可满足就增量开发，回归既有行为和新增需求。更换架构前列出受影响的渲染、输入、资源、存档和验收范围，说明工作量及限制。经确认后另建目标工程，保留旧工程并逐项复测。未开放能力应说明缺口。缺少锁的历史工程保留原构建流程。
4. 显式执行 `qdmp game build` 或 EMG 的 `qdmp build` 会从 npm 查询兼容的新 Kit。1.x 及以上保持主版本，0.x 保持次版本，只接受未标记弃用、满足 API 1 和 schema 2 的正式更新。成功后以 `reports/build.json` 的 `kitVersion` 为准。保留项目内引擎、源码和创建时的模板锁。
5. 已有工程的 inspect、verify、调试和上传按构建报告选 Kit。尚无报告时按 `template.lock.json` 的 `kitVersion` 选择。直接运行 `qdmp debug` 会用对应版本重建。Skill 默认在构建校验后使用 `qdmp debug --no-build` 调试已校验的产物。对应版本无法获取或完整性校验失败时停止，不删除锁或手改报告。需要更新时单独构建并重新验收，避免将不同构建的真机结论混用。

## Android 画布兼容

- PixiJS 使用 renderer.js 返回的 canvasTexture(sheet) 为原生离屏画布创建显式 CanvasResource。先画好纹理再创建精灵。避免依赖 P.Texture.WHITE、自动资源类型识别和 DOM。旧工程先核对自身适配器版本。
- EMG 主画布和离屏均拿不到 WebGL 时，Kit 以 EMG_GL_UNAVAILABLE 区分上下文缺失。确认 game.config.json 的 allow2D 与需求一致。明确要求 WebGL + 2D 兼容时检查 `allow2D: true`。本轮 Android 仅确认了[2D 兼容路径](acceptance.md)。仅当需求允许 2D 且主画布可取得 2D 上下文时，在项目的场景工厂捕获该错误并调用独立 2D 绘制入口，明确显示实际模式。着色器、业务代码或渲染层异常须保留原错。不要对强制 WebGL 需求静默降级。
- 用户明确需要独立页面兼容验证时，可另建已授权的 EMP 工程，使用页面内的 WebGL canvas 节点、页面触控与生命周期。资源随包分发，避免外部站点。Three.js 可用于几何与相机矩阵，把绘制交给页面 WebGL。此路径不证明完整 Three.js WebGLRenderer 能力，也不能替代 EMG 上传或验收。确认首帧、像素和交互后独立记录。
