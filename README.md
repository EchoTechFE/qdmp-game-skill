# 千岛小游戏 Skill

**开发预览，尚未正式发布。** [模板仓库](https://github.com/EchoTechFE/qdmp-game-template)提供四类示例，生成与构建还依赖带有游戏命令的 CLI 和执行库。四款 EMG V1 体验版均经测试者扫码确认显示和操作正常。《穿越光门》使用 Canvas 2D，原生 WebGL 仍未通过 EMG 真机验收。详见[验收记录](skills/qdmp-game-skill/references/acceptance.md)。

内部开发引导。千岛使用 [EMG 游戏协议](skills/qdmp-game-skill/references/emg.md)，微信使用小游戏工程。入口为 [qdmp-game-skill](skills/qdmp-game-skill/SKILL.md)。只分发引导与参考文档，运行时、游戏源码和测试身份由独立工作区管理。

将本仓库、qdmp-cli、qdmp-game-kit 和 qdmp-game-template 并列检出。使用 CLI 的 `feat/emg-game-preview` 分支，Node.js 版本至少为 22.12。在 CLI 目录运行 `pnpm install --frozen-lockfile`，在执行库目录运行 `npm ci`。可把本仓库 skills/qdmp-game-skill 作为独立技能加载。执行库通过 API 1 选择模板和构建目标。其他目录布局可设置 QDMP_GAME_KIT 和 QDMP_GAME_TEMPLATES。

```sh
node ../qdmp-cli/index.js game doctor
node ../qdmp-cli/index.js game plan '横屏飞船穿越八道光门'
node ../qdmp-cli/index.js game init ./flight '横屏飞船穿越八道光门'
node ../qdmp-cli/index.js game build ./flight
node ../qdmp-cli/index.js game verify ./flight
```

已有开发版本请按[体验版部署和真机验收](skills/qdmp-game-skill/references/experience.md)生成体验码。已有微信开发者工具工程请先[扫描并导出独立 EMG 工程](skills/qdmp-game-skill/references/wechat-import.md)。

阅读[选型范围](skills/qdmp-game-skill/references/routing.md)、[首局性能与资源](skills/qdmp-game-skill/references/performance.md)和[双端验收](skills/qdmp-game-skill/references/acceptance.md)。七类技术统一验收前保持内部联调。仅在授权项目中使用局域网调试，上传版本和发布需单独授权。
