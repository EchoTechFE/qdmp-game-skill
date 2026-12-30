// This updater is shipped inside the Skill. No npm installation or project access.
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { createHash } from "node:crypto"
import { execFileSync } from "node:child_process"
import { fileURLToPath, pathToFileURL } from "node:url"
import { parseArgs } from "node:util"

const name = "qdmp-game-skill", plugin = "qdmp-game", market = "qdmp-game-marketplace"
const repo = "EchoTechFE/" + name, github = "https://github.com/" + repo
const metadata = "references/skill-release.json"
const stable = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/
const hosts = {codex:".codex", "claude-code":".claude", qoder:".qoder", generic:".agents"}
const json = file => JSON.parse(fs.readFileSync(file, "utf8"))
const check = (ok, reason) => { if (!ok) throw Error(reason) }
const exists = file => !!fs.lstatSync(file, {throwIfNoEntry:false})

// v0.0.1 had no release metadata. Accept the tag and the subsequent documentation-only main.
const legacy = new Set([
  "3fe9b3691ee57b36dc3a25d67ca8e6d5465d873495ea59de9e83d4e9dec0aa34",
  "70ecefbfb3d5ee7596ebe37ac44cabfd61f360425c59b211d3cf115061543f08"
])

export function digest(root) {
  const hash = createHash("sha256")
  function visit(dir, prefix) {
    for (const name of fs.readdirSync(dir).sort()) {
      const file = path.join(dir, name), rel = prefix + name, stat = fs.lstatSync(file)
      if (stat.isDirectory()) visit(file, rel + "/")
      else {
        if (!stat.isFile()) throw Error("非普通文件 " + rel)
        if (rel === metadata) continue
        const data = fs.readFileSync(file, "utf8").replace(/\r\n/g, "\n")
        hash.update(JSON.stringify([rel, data]))
      }
    }
  }
  visit(root, "")
  return hash.digest("hex")
}

function version(dir) {
  const sum = digest(dir), file = path.join(dir, metadata)
  if (!exists(file)) return legacy.has(sum) ? "0.0.1" : null
  const info = json(file)
  return info.schema_version === 1 && info.repository === repo && typeof info.version === "string" && stable.test(info.version) && info.sha256 === sum ? info.version : null
}

export function compare(a, b) {
  const x = a.split(".").map(BigInt), y = b.split(".").map(BigInt)
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i] ? 1 : -1
  return 0
}

async function api(resource) {
  const res = await fetch("https://api.github.com/repos/" + repo + resource, {
    redirect:"error", signal:AbortSignal.timeout(10000), headers:{"User-Agent":name}
  })
  check(res.ok, "GitHub HTTP " + res.status)
  return res.json()
}

export async function latestRelease() {
  let latest
  for (let page = 1; ; page++) {
    const list = await api("/releases?per_page=100&page=" + page)
    check(Array.isArray(list), "GitHub 版本列表无效")
    for (const item of list) {
      const tag = item.tag_name
      if (item.draft !== false || item.prerelease !== false || !Number.isFinite(Date.parse(item.published_at))) continue
      if (!tag?.startsWith("v") || !stable.test(tag.slice(1))) continue
      if (!latest || compare(tag.slice(1), latest) > 0) latest = tag.slice(1)
    }
    if (list.length < 100) break
  }
  check(latest, "尚无稳定版")
  return latest
}

function run(binary, args, cwd) {
  const result = execFileSync(binary, args, {cwd, encoding:"utf8", timeout:60000,
    stdio:["ignore","pipe","pipe"], env:{...process.env, GIT_TERMINAL_PROMPT:"0"}})
  return result.trim()
}

async function checkout(work, latest) {
  const tag = "v" + latest, root = path.join(work, "release")
  const {sha} = await api("/commits/" + tag)
  check(/^[0-9a-f]{40}$/.test(sha), "发布提交无效")
  run("git", ["clone","--quiet","--depth","1","--branch",tag,"--",github + ".git",root], work)
  check(run("git", ["rev-parse","HEAD"], root) === sha, "发布标签与提交不一致")
  fs.rmSync(path.join(root, ".git"), {recursive:true})
  verifyRelease(root, latest)
  return root
}

export function verifyRelease(root, latest) {
  for (const host of ["codex","claude","qoder"]) {
    const manifest = json(path.join(root, "." + host + "-plugin", "plugin.json"))
    const catalog = json(path.join(root, "." + host + "-plugin", "marketplace.json"))
    check(manifest.name === plugin && manifest.version === latest, host + " 插件名称或版本不一致")
    check(catalog.name === market && catalog.plugins.length === 1 &&
      catalog.plugins[0].name === plugin && catalog.plugins[0].source === "./", host + " 市场入口不一致")
  }
  check(version(path.join(root, "skills", name)) === latest, "发布内容校验失败")
}

function channel(host, dir) {
  const home = os.homedir()
  const config = path.resolve(({codex:process.env.CODEX_HOME, "claude-code":process.env.CLAUDE_CONFIG_DIR,
    qoder:process.env.QODER_HOME})[host] || path.join(home, hosts[host]))
  if (dir === path.join(config, "skills", name)) return "personal"
  if (host === "generic") {
    const rel = path.relative(home, dir).split(path.sep).join("/")
    if (/^(?:\.[\w-]+|\.config\/[\w-]+)\/skills\/qdmp-game-skill$/.test(rel)) return "personal"
  }
  const base = path.join(config, "plugins", "cache", market, plugin)
  const folder = path.basename(path.resolve(dir, "../.."))
  if (stable.test(folder) && dir === path.join(base, folder, "skills", name)) return "plugin"
  return "unmanaged"
}

function codex(...args) {
  const binary = process.env.CODEX_CLI_PATH || [
    "/Applications/Codex.app/Contents/Resources/codex",
    "/Applications/ChatGPT.app/Contents/Resources/codex-cli/CodexCLI.app/Contents/MacOS/codex"
  ].find(file => fs.existsSync(file)) || "codex"
  return run(binary, ["plugin", ...args], os.homedir())
}

function codexInstall() {
  const data = JSON.parse(codex("list","--marketplace",market,"--json"))
  const id = plugin + "@" + market
  const rows = data.installed.filter(row => row.pluginId === id)
  const row = rows[0], source = row?.marketplaceSource
  const official = [repo, github, github + ".git", "git@github.com:" + repo + ".git"]
  check(rows.length === 1 && row.enabled && (!row.scope || row.scope === "user") &&
    source?.sourceType === "git" && official.includes(source.source) && !source.ref && !source.branch && !source.sha &&
    stable.test(row.version), "保留已固定版本、非官方或非用户级插件")
  return row.version
}

function updateCodex(dir, root, current, latest) {
  const cache = path.resolve(dir, "../../..")
  check(dir === path.join(cache, current, "skills", name) && codexInstall() === current, "当前插件与宿主记录不一致")
  const next = path.join(cache, latest, "skills", name)
  check(!exists(path.join(cache, latest)) || version(next) === latest, "目标缓存已有其他内容")
  // A marketplace upgrade can replace the plugin from main and remove the loaded directory.
  // Install only the verified release snapshot, keeping the tracking source unchanged.
  check(version(dir) === current, "当前插件已变化，请重新检查")
  codex("add",plugin + "@" + market,
    "-c",'marketplaces.' + market + '.source_type="local"',
    "-c","marketplaces." + market + ".source=" + JSON.stringify(root))
  check(codexInstall() === latest && version(next) === latest, "请复核 Codex 插件版本并重载")
  return next
}

function updatePersonal(dir, root, current, latest) {
  const parent = path.dirname(dir)
  const transaction = fs.mkdtempSync(path.join(path.dirname(parent), ".qdmp-game-update-"))
  const staged = path.join(transaction, "next"), previous = path.join(transaction, "previous")
  try {
    fs.cpSync(path.join(root, "skills", name), staged, {recursive:true})
    check(version(staged) === latest && version(dir) === current, "安装内容已变化，请重新检查")
    fs.renameSync(dir, previous)
    try {
      check(version(previous) === current, "检测到并发更新")
      fs.renameSync(staged, dir)
      check(version(dir) === latest, "安装后复验失败")
    } catch (error) {
      if (exists(dir) && !exists(staged)) fs.renameSync(dir, staged)
      if (!exists(dir)) fs.renameSync(previous, dir)
      throw error
    }
    fs.rmSync(previous, {recursive:true})
    return dir
  } finally {
    // Keep the old copy if the filesystem prevented rollback.
    if (!exists(previous)) fs.rmSync(transaction, {recursive:true, force:true})
  }
}

export async function ensureCurrent(mode, {host, dir, loaded}) {
  check(["ensure","diagnose"].includes(mode) && Object.hasOwn(hosts, host), "请指定 ensure 或 diagnose 及当前宿主")
  check(path.isAbsolute(dir) && path.basename(dir) === name, "请使用实际 Skill 绝对路径")
  check(!loaded || stable.test(loaded), "会话版本无效")
  const kind = channel(host, dir)
  const result = {host, channel:kind, active:false, loaded_version:loaded}
  if (kind === "unmanaged" || fs.realpathSync(dir) !== dir || exists(path.join(dir, ".git"))) {
    return {...result, state:"unmanaged"}
  }
  const current = version(dir)
  if (!current) return {...result, state:"local_changes"}
  result.installed = current
  const latest = await latestRelease()
  result.latest = latest
  result.url = github + "/releases/tag/v" + latest
  if (compare(current, latest) >= 0) {
    result.active = loaded === current
    return {...result, state:current !== latest ? "newer_preserved" : (!loaded || result.active) ? "current" : "reload_required"}
  }
  if (mode === "diagnose") return {...result, state:"available"}
  if (kind === "plugin" && host !== "codex") return {...result, state:"manual_required"}
  const work = fs.mkdtempSync(path.join(os.tmpdir(), "qdmp-game-release-"))
  try {
    const root = await checkout(work, latest)
    const update = kind === "personal" ? updatePersonal : updateCodex
    const target = update(dir, root, current, latest)
    return {...result, state:"updated", previous:current, installed:latest, reload_required:true, skill_dir:target}
  } finally { fs.rmSync(work, {recursive:true,force:true}) }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    const {values, positionals} = parseArgs({allowPositionals:true, options:{
      host:{type:"string"}, "skill-dir":{type:"string"}, "loaded-version":{type:"string"}, cwd:{type:"string"}
    }})
    const dir = values["skill-dir"] || fileURLToPath(new URL("../", import.meta.url))
    check(path.isAbsolute(dir), "请指定绝对路径")
    console.log(JSON.stringify(await ensureCurrent(positionals[0], {
      host:values.host, dir:path.resolve(dir), loaded:values["loaded-version"]
    })))
  } catch (error) {
    console.log(JSON.stringify({state:"unavailable", active:false, error:error.message.split("\n")[0]}))
    process.exitCode = 1
  }
}
