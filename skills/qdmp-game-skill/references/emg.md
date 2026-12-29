# EMG 配置与版本包

千岛的应用类型为 `loader: "EMG"`。Furina 的客户端分支读取 `app.runtimeType: "game"` 与 `app.entryPagePath: "game"`，执行 logic.js 注册的 game 模块。三个开放模板均使用 wx.createCanvas()。禁止仅改旧 EMP 的 loader。保留旧工程，在新目录生成 EMG 入口并重新验收。

绑定或变更目标后重新执行 `qdmp game build` 和 `qdmp game verify`。上传时会核对构建报告中与环境、EMG 和 AppID 绑定的摘要。旧报告缺少身份记录时需重建。不得改写报告来切换目标。

PixiJS 的 EMG 包要保留 PIXI-LICENSE.txt 和 PIXI-NOTICE.txt，历史 Cocos 工程保留 LICENSE.md。优化体积时排除许可声明，导入已有项目另行核对第三方分发权。

只在生成的工程根目录维护 qdmp-config.json。prod 读取 appId，dev 读取 devAppId。示例不含真实身份。

```json
{
  "loader": "EMG",
  "appId": "",
  "devAppId": "",
  "gamePublic": {
    "channel": "default",
    "assetBaseUrl": "https://assets.example.org",
    "apiBaseUrl": "https://api.example.org"
  }
}
```

- gamePublic 可留空。以上三个字段会编译到 v.options.gamePublic。URL 须用 HTTPS，不能含用户信息、查询参数或片段。修改这些字段后重新构建。
- 真实密钥如 appSecret、后端 variables 只放本机主配置，供受信任的后端或构建工具读取。主配置不入 Git、不随包分发，严禁把长期密钥写入 gamePublic、源码、日志、前端配置或资源清单。客户端调用需签名的服务时由后端代签。模板默认仅生成前端。
- `qdmp build` 按工程 loader 分流。无 AppID 也可运行 game build、game verify。调试或上传前须核对平台身份、工程类型和产物入口，匹配后使用对应环境的 AppID。
- 千岛编译目录为 frontend/dist/main。dist/qiandao.zip 不带身份。EMG 单主包以 main/ 为 ZIP 根下的目录，必含 main/app-config.json 和 main/logic.js。CLI 在打包快照中加入 main/qdmp.json，只写所选 appId、EMG 和上传时的版本号。客户端解压到 AppID 目录。不要嵌套第二层 AppID。
- EMG 版本包使用 `game/{appId}/{appId}_{code}.zip`，压缩后含身份须小于 8 MiB（8,388,608 字节）。EMP 使用 mp/，须小于 6 MiB（6,291,456 字节）。服务端签发的更低上限同样生效。仅在得到上传授权后使用 qdmp upload，上传、设置体验版、发布分别确认。
- verify 检查输入、入口和产物摘要。deviceTest 为 pending 时需另外记录扫码结果，保留原始构建报告。先确认画面和交互，再记录平台、设备、客户端、SDK、游戏包摘要及结果。WebGL 额外检查真实上下文、首帧和恢复。不得回退到 EMP 页面冒充通过。

## 构建、调试与上传检查

| 环节 | 检查内容 | 不通过时 |
| --- | --- | --- |
| 应用预检 | `qdmp deploy prepare --scope frontend --json` 核对目标环境、账号、权限、应用状态和 loader。按需补齐本地配置 | 处理预检返回项，禁止用 EMP 身份打 EMG 包 |
| 工程构建 | `qdmp game build` 生成运行目录和无身份 ZIP，记录实际体积。`qdmp game verify` 复核模板锁、源码、资源、方向、入口、摘要及运行目录与 ZIP 的一致性 | 仅体积超限时保留新产物。其他校验失败时修正并重建 |
| 局域网调试 | CLI 核对 EMG 单主包、配置、唯一可解析的 game 模块工厂及应用身份，测量实际调试包 | 格式或身份异常仍阻止调试。达到或超过 8 MiB 只提示，继续出码和下载 |
| 上传版本 | 除上述格式检查外，另核对环境与 AppID 对应的构建身份，按本地与平台上限中的较小值检查含身份和版本号的最终 ZIP | 达到或超过有效上限即停止上传，不登记版本 |

预检 ready 仅代表目标应用准备就绪。普通 verify 可在未绑定状态执行，不能代替上传身份检查。没有 Kit 锁与报告的独立编译产物不能做源码对比，上传需从编译元数据验证身份并通过 CLI 包格式检查。微信小游戏先导出到新目录，禁止直接上传原微信目录或微信压缩包。

## 新版本预检

绑定已授权的 EMG AppID，在游戏工程根目录执行以下检查。只有预检返回 ready、工程与平台身份一致、入口及包体校验通过后，才按授权进行[上传或体验版设置](experience.md)。已有开发版本直接进入对应的切换流程。

```sh
qdmp deploy prepare --scope frontend --json
qdmp build
qdmp game verify
```
