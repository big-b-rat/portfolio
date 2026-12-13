// After `vite build`: copy dist/index.html to the other routes so the site works on any
// static host without rewrite rules (/home -> dist/home/index.html, etc.), plus a 404.html
// fallback for hosts that support it (GitHub Pages, Netlify, Cloudflare Pages).
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist")
const html = fs.readFileSync(path.join(dist, "index.html"))
for (const route of ["home", "about"]) {
    fs.mkdirSync(path.join(dist, route), { recursive: true })
    fs.writeFileSync(path.join(dist, route, "index.html"), html)
}
fs.writeFileSync(path.join(dist, "404.html"), html)
console.log("postbuild: wrote home/index.html, about/index.html, 404.html")
