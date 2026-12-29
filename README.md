# 千岛小游戏 Skill

本仓库仅提供开发指引和插件元数据。qdmp-cli 提供命令入口，qdmp-game-kit 执行架构选择、双端构建和校验，qdmp-game-template 仅提供空架构。

内部开发引导。千岛使用 [EMG 游戏协议](skills/qdmp-game-skill/references/emg.md)，微信使用小游戏工程。入口为 [qdmp-game-skill](skills/qdmp-game-skill/SKILL.md)。只分发引导与参考文档，运行时、游戏源码和测试身份由独立工作区管理。

将本仓库、qdmp-cli、qdmp-game-kit 和 qdmp-game-template 并列检出。使用支持 game 子命令的 CLI，Node.js 版本至少为 22.12。在 CLI 目录运行 `pnpm install --frozen-lockfile`，在已确认来源的执行库目录依次运行 `node scripts/check-dependencies.mjs` 和 `npm ci --ignore-scripts --registry=https://registry.npmjs.org`。可把本仓库 skills/qdmp-game-skill 作为独立技能加载。执行库通过 API 1 选择模板和构建目标。其他目录布局可设置 QDMP_GAME_KIT 和 QDMP_GAME_TEMPLATES 的绝对路径。CLI 校验执行库与依赖后才加载。新建 Cocos 节点工程另需[已授权的本地导出](skills/qdmp-game-skill/references/cocos-node.md)。

```sh
node ../qdmp-cli/index.js game doctor
node ../qdmp-cli/index.js game plan '横屏，精灵动画'
node ../qdmp-cli/index.js game init ./my-game '横屏，精灵动画'
# 在 my-game/source/runtime/play.js 实现用户需求后构建
node ../qdmp-cli/index.js game build ./my-game
node ../qdmp-cli/index.js game verify ./my-game
```

已有开发版本请按[体验版部署和真机验收](skills/qdmp-game-skill/references/experience.md)生成体验码。已有微信开发者工具工程请先[扫描并导出独立 EMG 工程](skills/qdmp-game-skill/references/wechat-import.md)。

阅读[选型范围](skills/qdmp-game-skill/references/routing.md)、[首局性能与资源](skills/qdmp-game-skill/references/performance.md)和[双端验收](skills/qdmp-game-skill/references/acceptance.md)。七类技术统一验收前保持内部联调。仅在授权项目中使用局域网调试，上传版本和发布需单独授权。
