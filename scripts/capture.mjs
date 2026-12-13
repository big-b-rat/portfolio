// Capture the local build at the same viewports and scroll positions as the
// reference frames in live-snapshot/screenshots/scroll/.
//
//   npm run build && npm run capture            # all pages, both viewports
//   npm run capture -- index-desktop about-mobile
//   BASE_URL=http://localhost:5173 npm run capture   # capture a server that is already running
//
// Output: scripts/out/local/<page>-<viewport>/NN-y<scrollY>.png
import { spawn } from "node:child_process"
import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"
import puppeteer from "puppeteer-core"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const REF = path.join(ROOT, "live-snapshot/screenshots/scroll")
const OUT = path.join(ROOT, "scripts/out/local")
const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
const PORT = 4173
const VIEWPORTS = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } }
const ROUTES = { index: "/", home: "/home", about: "/about" }

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function waitForServer(url, tries = 60) {
    for (let i = 0; i < tries; i++) {
        try {
            const res = await fetch(url)
            if (res.ok) return
        } catch {
            /* not up yet */
        }
        await sleep(250)
    }
    throw new Error(`Server did not start at ${url}`)
}

const only = process.argv.slice(2)
const sets = fs
    .readdirSync(REF)
    .filter((d) => fs.statSync(path.join(REF, d)).isDirectory())
    .filter((d) => only.length === 0 || only.includes(d))

let server
let base = process.env.BASE_URL
if (!base) {
    server = spawn(process.execPath, [path.join(ROOT, "node_modules/vite/bin/vite.js"), "preview", "--port", String(PORT), "--strictPort"], {
        cwd: ROOT,
        stdio: "ignore",
    })
    base = `http://localhost:${PORT}`
}

const consoleProblems = []
try {
    await waitForServer(base)
    const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--hide-scrollbars"] })
    for (const set of sets) {
        const [pageName, vpName] = set.split("-")
        const frames = fs
            .readdirSync(path.join(REF, set))
            .filter((f) => f.endsWith(".png"))
            .sort()
        const page = await browser.newPage()
        page.on("console", (m) => {
            if (m.type() === "error") consoleProblems.push(`${set}: console.error ${m.text()}`)
        })
        page.on("pageerror", (e) => consoleProblems.push(`${set}: pageerror ${e.message}`))
        page.on("requestfailed", (r) => consoleProblems.push(`${set}: request failed ${r.url()}`))
        await page.setViewport({ ...VIEWPORTS[vpName], deviceScaleFactor: 1 })
        await page.goto(base + ROUTES[pageName], { waitUntil: "networkidle2", timeout: 60000 })
        await sleep(5000) // loader + hero entrance
        const dir = path.join(OUT, set)
        fs.mkdirSync(dir, { recursive: true })
        const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight)
        for (const f of frames) {
            const y = Number(f.match(/-y(\d+)\.png$/)[1])
            await page.evaluate((top) => window.scrollTo(0, top), y)
            await sleep(700)
            await page.screenshot({ path: path.join(dir, f) })
        }
        console.log(`${set}: ${frames.length} frames (scrollHeight ${scrollHeight}px)`)
        await page.close()
    }
    await browser.close()
} finally {
    server?.kill()
}

if (consoleProblems.length) {
    console.log("\nConsole problems:\n" + [...new Set(consoleProblems)].join("\n"))
    process.exitCode = 1
} else {
    console.log("\nNo console errors, page errors or failed requests.")
}
