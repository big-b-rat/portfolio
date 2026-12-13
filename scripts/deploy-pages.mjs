// Publishes the built site to the repo's gh-pages branch (GitHub Pages serves it at /portfolio/).
// Run via `npm run deploy`, which builds with BASE_PATH=/portfolio/ first.
// Pushes dist/ as a single fresh commit, so the gh-pages branch never accumulates history.
import { execSync } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const dist = path.join(root, "dist")
const sh = (cmd, cwd = root) => execSync(cmd, { cwd, stdio: "pipe" }).toString().trim()

if (!fs.existsSync(path.join(dist, "index.html"))) throw new Error("dist/ is missing: run the build first")
const html = fs.readFileSync(path.join(dist, "index.html"), "utf8")
if (!html.includes("/portfolio/assets/")) throw new Error("dist/ was not built with BASE_PATH=/portfolio/")

const remote = sh("git remote get-url origin")
const source = sh("git rev-parse --short HEAD")
fs.writeFileSync(path.join(dist, ".nojekyll"), "") // serve files as-is, no Jekyll processing

const tmpGit = path.join(dist, ".git")
fs.rmSync(tmpGit, { recursive: true, force: true })
try {
    sh("git init -q -b gh-pages", dist)
    sh("git add -A", dist)
    sh(`git -c user.name="$(git -C .. config user.name)" -c user.email="$(git -C .. config user.email)" commit -q -m "Deploy ${source}"`, dist)
    // A fresh one-commit push carries every asset in one pack; the default HTTP buffer / HTTP2 can fail with "RPC failed; HTTP 400".
    sh(`git -c http.postBuffer=524288000 -c http.version=HTTP/1.1 push -q -f ${JSON.stringify(remote)} gh-pages`, dist)
} finally {
    fs.rmSync(tmpGit, { recursive: true, force: true })
}
console.log(`deploy: pushed build of ${source} to gh-pages`)
