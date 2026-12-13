// Compare local captures (scripts/out/local) with the live reference frames
// (live-snapshot/screenshots/scroll) and write side-by-side sheets + a report.
//
//   npm run compare
//
// Output: scripts/out/compare/<set>/NN-y<scrollY>.png  (reference | local | diff)
//         scripts/out/compare/report.md
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import pixelmatch from "pixelmatch"
import { PNG } from "pngjs"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const REF = path.join(ROOT, "live-snapshot/screenshots/scroll")
const LOCAL = path.join(ROOT, "scripts/out/local")
const OUT = path.join(ROOT, "scripts/out/compare")

const rows = []
for (const set of fs.readdirSync(LOCAL).sort()) {
    const dir = path.join(LOCAL, set)
    if (!fs.statSync(dir).isDirectory()) continue
    fs.mkdirSync(path.join(OUT, set), { recursive: true })
    for (const f of fs.readdirSync(dir).filter((n) => n.endsWith(".png")).sort()) {
        const refPath = path.join(REF, set, f)
        if (!fs.existsSync(refPath)) continue
        const a = PNG.sync.read(fs.readFileSync(refPath))
        const b = PNG.sync.read(fs.readFileSync(path.join(dir, f)))
        const w = Math.min(a.width, b.width)
        const h = Math.min(a.height, b.height)
        const crop = (img) => {
            if (img.width === w && img.height === h) return img
            const out = new PNG({ width: w, height: h })
            PNG.bitblt(img, out, 0, 0, w, h, 0, 0)
            return out
        }
        const ca = crop(a)
        const cb = crop(b)
        const diff = new PNG({ width: w, height: h })
        // threshold 0.2 ignores the animated film grain; anything flagged is a real difference
        const changed = pixelmatch(ca.data, cb.data, diff.data, w, h, { threshold: 0.2, alpha: 0.35 })
        const pct = (changed / (w * h)) * 100
        const sheet = new PNG({ width: w * 3 + 16, height: h })
        sheet.data.fill(255)
        PNG.bitblt(ca, sheet, 0, 0, w, h, 0, 0)
        PNG.bitblt(cb, sheet, 0, 0, w, h, w + 8, 0)
        PNG.bitblt(diff, sheet, 0, 0, w, h, (w + 8) * 2, 0)
        fs.writeFileSync(path.join(OUT, set, f), PNG.sync.write(sheet))
        rows.push({ set, frame: f, pct })
    }
}

const lines = ["# Local build vs live reference", "", "Share of pixels that differ per frame (pixelmatch, threshold 0.2).", "", "| Set | Frame | Differs |", "|---|---|---|"]
for (const r of rows) lines.push(`| ${r.set} | ${r.frame} | ${r.pct.toFixed(2)}% |`)
const bySet = {}
for (const r of rows) (bySet[r.set] ||= []).push(r.pct)
lines.push("", "| Set | Frames | Mean | Worst |", "|---|---|---|---|")
for (const [set, v] of Object.entries(bySet)) {
    lines.push(`| ${set} | ${v.length} | ${(v.reduce((s, x) => s + x, 0) / v.length).toFixed(2)}% | ${Math.max(...v).toFixed(2)}% |`)
}
fs.mkdirSync(OUT, { recursive: true })
fs.writeFileSync(path.join(OUT, "report.md"), lines.join("\n") + "\n")
console.log(lines.slice(lines.indexOf("| Set | Frames | Mean | Worst |")).join("\n"))
console.log(`\nSheets + report written to ${path.relative(ROOT, OUT)}`)
