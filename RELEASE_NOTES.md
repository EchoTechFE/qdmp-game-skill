## v0.0.3 · 统一小游戏插件和技能命名

- 独立安装沿用短名 `qdmp-game-skill`。解压本页附件 `qdmp-game-skill-v0.0.3.zip`，将完整的 `qdmp-game-skill` 文件夹放入 `${CODEX_HOME:-$HOME/.codex}/skills/`，再新开会话。
- Codex、Claude Code 和 Qoder 的插件名改为 `qdmp-game`。Codex 市场安装命令为 `codex plugin add qdmp-game@qdmp-game-marketplace`，技能列表显示 `qdmp-game:qdmp-game-skill`。
- Codex 更新器从已校验的正式版快照安装，避免先刷新市场导致当前插件目录被替换。发布前检查三个宿主的名称、版本与技能内容摘要。

**旧版需要手动迁移一次。** v0.0.2 的更新器会拒绝更名后的插件。请先备份本地修改，按[迁移步骤](https://github.com/EchoTechFE/qdmp-game-skill/blob/v0.0.3/README.md#安装和更新游戏-skill)选择独立安装或市场安装，并移除旧入口 `qdmp-game-skill@qdmp-game-marketplace`。同一宿主只启用一个渠道。
