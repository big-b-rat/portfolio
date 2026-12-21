// Publishes the case-file site to the gh-pages branch (GitHub Pages serves it at /portfolio/).
//   /portfolio/            the desk: a closed case file that opens          (case-file/index.html)
//   /portfolio/file.html   the open file: who she is, the index, the cases  (case-file/file.html)
//   /portfolio/old/        the previous site (the Framer replica in src/), rebuilt for that address
// Run: node scripts/deploy-case-file.mjs            add --dry to build the folder without pushing
import { execSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import os from "node:os"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const sh = (cmd, cwd = root, env = {}) => execSync(cmd, { cwd, stdio: "pipe", env: { ...process.env, ...env } }).toString().trim()
const out = path.join(os.tmpdir(), "portfolio-pages")
fs.rmSync(out, { recursive: true, force: true })
fs.cpSync(path.join(root, "case-file"), out, { recursive: true })
sh("npm run build", root, { BASE_PATH: "/portfolio/old/" })
if (!fs.readFileSync(path.join(root, "dist/index.html"), "utf8").includes("/portfolio/old/assets/")) throw new Error("old site was not built for /portfolio/old/")
fs.cpSync(path.join(root, "dist"), path.join(out, "old"), { recursive: true })
fs.writeFileSync(path.join(out, ".nojekyll"), "")
// browsers keep files from GitHub Pages for up to ten minutes: give the shared loader a new address on every deploy
const stamp = sh("git rev-parse --short HEAD")
for (const page of ["index.html", "file.html"]) { const f = path.join(out, page); fs.writeFileSync(f, fs.readFileSync(f, "utf8").replace('src="loader.js"', `src="loader.js?v=${stamp}"`)) }
console.log("built", out)
if (process.argv.includes("--dry")) process.exit(0)
const remote = sh("git remote get-url origin"), source = sh("git rev-parse --short HEAD")
sh("git init -q -b gh-pages", out)
sh("git add -A", out)
sh(`git -c user.name="$(git -C ${JSON.stringify(root)} config user.name)" -c user.email="$(git -C ${JSON.stringify(root)} config user.email)" commit -q -m "Deploy case-file site from ${source}"`, out)
sh(`git -c http.postBuffer=524288000 -c http.version=HTTP/1.1 push -q -f ${JSON.stringify(remote)} gh-pages`, out)
fs.rmSync(path.join(out, ".git"), { recursive: true, force: true })
console.log(`deploy: pushed case-file site (from ${source}) to gh-pages`)
