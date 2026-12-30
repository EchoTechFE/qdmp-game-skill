# 千岛小游戏开发 Skill 发布流程

## 分发边界

技能与插件从受版本控制的文件打包。只分发通用指引和插件元数据。验收工程、业务规则、素材、应用身份、二维码、设备日志与构建产物均保留在独立工作区。

## 发布与补跑

1. 同步更新 `RELEASE_NOTES.md`、三个宿主的插件版本、Skill 版本和摘要、安装链接和示例版本。在仓库根目录运行 `node scripts/check-release-version.mjs vX.Y.Z`，替换为计划发布的标签。
2. 先合入 `main`，在 [Actions](https://github.com/EchoTechFE/qdmp-game-skill/actions/workflows/publish-qdmp-game-release.yml) 确认目标提交的预检和 ZIP 校验通过。PR 和主分支推送只校验。
3. 单独推送正式标签。使用已通过预检的提交，不要把新工作流和首个版本标签一起推送。

```sh
git fetch origin main
tag=vX.Y.Z  # 替换为本次正式版本
git tag "$tag" origin/main &&
git push origin "refs/tags/$tag"
```

正式标签匹配 `vX.Y.Z` 时，工作流复核提交归属、市场内容和版本，创建 GitHub 正式 Release 并附上独立版 ZIP。发布后核对 Release、附件和更新检测结果。需要演练标签触发时，可在对应提交上使用 `vX.Y.Z-check`，只做校验，不创建 Release。

若正式标签已推送却没有运行记录，在 Actions 里选择 **Publish QDMP Game Skill → Run workflow**，从 `main` 运行并填写已有的正式标签。默认只校验。确认缺少 Release 后才勾选补发选项。工作流会跳过已有 Release，不覆盖附件。无需删除或移动正式标签。
