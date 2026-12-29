# 已有微信小游戏

先核对工程根目录。已导出的千岛工程按原有 loader 和模板锁维护，不因目录内保留微信源码而重复导入。对独立微信工程，按以下顺序识别。

1. 查看 `project.config.json`。已声明 `compileType` 时只接受 `game`。即使含有同名游戏文件，`miniprogram` 页面工程也保留原有流程。
2. 按 `minigameRoot`、`miniprogramRoot`、项目根目录的优先顺序确定游戏目录。确认目录中同时有 `game.json` 和入口文件（`game.js` 或 `game.ts`）。未声明类型时也用这组文件识别。入口无法确认时先核对源码，不初始化模板、不覆盖用户文件。
3. 确认是微信小游戏后，先只读扫描，再导出到新目录并校验。用户只要求评估时，完成扫描后停止。

```sh
qdmp game inspect ./my-wechat
qdmp game build ./my-wechat --output ./my-emg
qdmp game verify ./my-emg
```

在原微信游戏目录执行 `qdmp build` 也能识别并导出，默认在同级生成带 -emg 后缀的新目录。再次导入时使用新的输出目录，或直接在已导出的 source/runtime 调整后重建。检查 game.config.json 与 game.json 的方向一致。新增本地媒体时同步维护 resources.json。

- 识别 minigameRoot 和 miniprogramRoot，以游戏入口为起点，编译可静态解析的本地 CommonJS、ES 模块、TypeScript 和 JSON。TypeScript 转译不包含类型检查。编译不执行用户的安装脚本。
- 保留微信原工程，导出工程只收录实际引用的模块、可识别的本地媒体、许可文件与游戏配置。微信 AppID、项目私有配置及千岛身份不互相复用。检查业务代码里的硬编码配置、动态拼接路径、远程域名和资源许可。
- 动态依赖、缺失文件、分包、插件、Worker、开放数据域及已知微信专属能力需要先适配。根据报错定位文件，不能删掉原功能来换取构建通过。逐项核对扫描结果的 `warnings` 和导出报告的 `imported.warnings`。静态扫描无法证明所有动态接口都可运行。
- 识别到 WebGL 时先核对宿主和实际渲染路径。已有游戏不能通过替换 getContext 参数自动变成 2D。保留原有玩法与素材。
- 保留微信原工程，检查导出的 EMG 工程后按[EMG 版本包流程](emg.md)绑定千岛测试应用。必须在导出的工程根目录预检、编译和上传。未经授权不得上传、设体验版或发布。
