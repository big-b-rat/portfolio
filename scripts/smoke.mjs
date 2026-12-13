// Functional smoke test of the built site (interactions the screenshots can't prove).
//   npm run build && npm run smoke
import { spawn } from "node:child_process"
import path from "node:path"
import { fileURLToPath } from "node:url"
import puppeteer from "puppeteer-core"

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const CHROME = process.env.CHROME_PATH || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
const PORT = 4175
const base = `http://localhost:${PORT}`
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const server = spawn(process.execPath, [path.join(ROOT, "node_modules/vite/bin/vite.js"), "preview", "--port", String(PORT), "--strictPort"], {
    cwd: ROOT,
    stdio: "ignore",
})
const results = []
const check = (name, ok, detail = "") => {
    results.push(ok)
    console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`)
}
const problems = []

try {
    let up = false
    for (let i = 0; i < 60 && !up; i++) {
        try {
            up = (await fetch(base)).ok
        } catch {
            await sleep(250)
        }
    }
    if (!up) throw new Error(`Preview server did not start on ${base} (is another "vite preview" already running for this project?)`)
    const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new" })
    const page = await browser.newPage()
    page.on("console", (m) => {
        if (m.type() === "error") problems.push(m.text())
    })
    page.on("pageerror", (e) => problems.push(e.message))
    await page.setViewport({ width: 1440, height: 900 })

    // --- "/" : loader, then hero
    await page.goto(base + "/", { waitUntil: "domcontentloaded" })
    await sleep(400)
    check("loader shows on /", (await page.$(".loader")) !== null)
    await sleep(4200)
    check("loader is gone after the intro", (await page.$(".loader")) === null)
    check(
        "hero entrance has run",
        await page.$eval(".hero", (el) => el.classList.contains("hero--ready"))
    )
    const m1 = await page.$eval(".hero__marquee-track", (el) => getComputedStyle(el).transform)
    await sleep(500)
    const m2 = await page.$eval(".hero__marquee-track", (el) => getComputedStyle(el).transform)
    check("marquee is moving", m1 !== m2)
    check("six project cards on /", (await page.$$(".pcard")).length === 6)

    // --- FAQ accordion
    await page.evaluate(() => document.querySelector("#work").scrollIntoView())
    await sleep(400)
    const q = await page.$$(".faq__question")
    await q[0].click()
    await sleep(700)
    const first = await page.$$eval(".faq__answer", (els) => els.map((e) => e.textContent))
    check("FAQ opens", first.join("").includes("bigger picture"))
    await q[1].click()
    await sleep(700)
    const answers = await page.$$eval(".faq__answer", (els) => els.map((e) => e.textContent))
    check("FAQ keeps one item open", answers.length === 1 && answers[0].includes("hire me"))

    // --- wordle
    await page.click(".wordle")
    await page.keyboard.type("crane")
    await page.keyboard.press("Enter")
    await page.keyboard.type("buyer")
    await page.keyboard.press("Enter")
    await sleep(1200)
    const correct = (await page.$$(".wordle__tile--correct")).length
    const absent = (await page.$$(".wordle__tile--absent")).length
    check("wordle scores guesses", correct >= 5 && absent >= 1, `${correct} correct, ${absent} absent`)

    // --- hover preview + custom cursor
    const card = await page.$(".pcard")
    const box = await card.boundingBox()
    await page.mouse.move(box.x + box.width / 2, Math.min(box.y + 150, 700))
    await sleep(900)
    const shown = (await page.$$('.preview__media[data-shown="true"]')).length
    check("hovering a card fills the preview column", shown === 3, `${shown} tiles shown`)
    const cursorHover = await page.$eval(".cursor", (el) => el.dataset.hover)
    check("cursor switches to the hand over a link", cursorHover === "true")

    // --- contact form stub
    await page.evaluate(() => document.querySelector("#contact").scrollIntoView())
    await sleep(500)
    await page.type('.cg-form input[name="email"]', "test@example.com")
    await page.click(".cg-card--1 .submit")
    await sleep(1500)
    const state = await page.$eval(".cg-card--1 .submit", (el) => el.dataset.state)
    check("contact form shows its success state", state === "success", `state ${state}`)

    // --- navigation
    await page.evaluate(() => window.scrollTo(0, 0))
    await sleep(300)
    await page.click('.nav__link[href="/about"]')
    await sleep(800)
    check("About link navigates to /about", page.url().endsWith("/about") && (await page.$(".collage")) !== null)
    await page.click('.nav__link[href="/home#work"]')
    await sleep(2500)
    const workTop = await page.evaluate(() => Math.round(document.querySelector("#work").getBoundingClientRect().top))
    check("Work link lands on /home#work", page.url().endsWith("/home#work") && Math.abs(workTop) < 5, `#work top ${workTop}px`)
    const homeCards = (await page.$$(".pcard")).length
    check("/home has no loader and five cards", (await page.$(".loader")) === null && homeCards === 5)

    // --- deep links served as static files
    for (const route of ["/home", "/about"]) {
        const res = await fetch(base + route)
        check(`${route} is served directly`, res.ok)
    }

    // --- reduced motion: no loader, no marquee animation
    const rm = await browser.newPage()
    await rm.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }])
    await rm.goto(base + "/", { waitUntil: "domcontentloaded" })
    await sleep(600)
    check("reduced motion skips the loader", (await rm.$(".loader")) === null)
    const anim = await rm.$eval(".hero__marquee-track", (el) => getComputedStyle(el).animationName)
    check("reduced motion stops the marquee", anim === "none", `animation ${anim}`)

    check("no console or page errors", problems.length === 0, problems.join(" | "))
    await browser.close()
} finally {
    server.kill()
}
process.exitCode = results.every(Boolean) ? 0 : 1
