import assert from "node:assert/strict"
import {execFileSync} from "node:child_process"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import {fileURLToPath} from "node:url"
import {digest, verifyRelease} from "../skills/qdmp-game-skill/scripts/ensure-current.mjs"

const root = fileURLToPath(new URL("../", import.meta.url))
const skill = "skills/qdmp-game-skill"
const read = file => fs.readFileSync(path.join(root, file), "utf8")
const metadata = JSON.parse(read(skill + "/references/skill-release.json"))
const tag = "v" + metadata.version
if (process.argv[2]) assert.equal(process.argv[2], tag, "标签与发布版本不一致")
const doc = read(skill + "/SKILL.md").replaceAll("\r\n", "\n")
assert.match(doc, /^---\nname: qdmp-game-skill\n/)
assert.equal(doc.match(/--loaded-version (\S+)/)?.[1], metadata.version)
assert.equal(JSON.parse(read(".codex-plugin/plugin.json")).skills, "./skills")
assert(read("RELEASE_NOTES.md").startsWith("## " + tag + " "))
assert(read("README.md").includes("/releases/download/" + tag + "/qdmp-game-skill-" + tag + ".zip"))
assert.match(read("README.md"), /^codex plugin add qdmp-game@qdmp-game-marketplace$/m)

// Local development fixtures can live under skills/. Only tracked paths ship.
const snapshot = fs.mkdtempSync(path.join(os.tmpdir(), "qdmp-game-check-"))
try {
  const files = execFileSync("git", ["ls-files", "-z", "--", "skills", ".codex-plugin", ".claude-plugin", ".qoder-plugin"],
    {cwd:root, encoding:"utf8"}).split("\0").filter(Boolean)
  for (const file of files) {
    const src = path.join(root, file), dest = path.join(snapshot, file)
    assert(fs.lstatSync(src).isFile(), file)
    fs.mkdirSync(path.dirname(dest), {recursive:true})
    fs.copyFileSync(src, dest)
  }
  assert.equal(digest(path.join(snapshot, skill)), metadata.sha256, "发布内容摘要不一致")
  verifyRelease(snapshot, metadata.version)
  console.log(tag + " OK · qdmp-game@qdmp-game-marketplace · qdmp-game:qdmp-game-skill · qdmp-game-skill")
} finally {
  fs.rmSync(snapshot, {recursive:true, force:true})
}
