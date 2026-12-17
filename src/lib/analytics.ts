// Google Analytics 4. Loads only on the published site, and only once VITE_GA_ID is set in .env.production.
//
// What gets sent:
//   page_view               every page, with a readable title ("Home", "About"); sent by PageTracker in App.tsx
//   section_view            once per visit when the Work or Contact section scrolls into view   (param: section)
//   open_case_study         any case study card clicked                                       (params: project_name, position)
//   open_first_case_study   the first case study card clicked, as its own event               (param: project_name)
//   resume_open / linkedin_click / behance_click / email_click   those links, wherever they sit on the page

declare global {
    interface Window {
        dataLayer: unknown[]
        gtag?: (...args: unknown[]) => void
    }
}

type Params = Record<string, string | number>

export function track(event: string, params: Params = {}) {
    window.gtag?.("event", event, params)
}

const PAGE_TITLES: Record<string, string> = { "/": "Home", "/home": "Home", "/about": "About" }

export function trackPage(rawPath: string) {
    // GitHub Pages serves /home as /home/, so drop the trailing slash before naming the page
    const pathname = rawPath.replace(/(.)\/+$/, "$1")
    track("page_view", {
        page_title: PAGE_TITLES[pathname] ?? pathname,
        page_location: window.location.href,
        page_path: pathname,
    })
}

/** Which tracked link an <a> is, from its address. */
function linkEvent(href: string): string | null {
    if (href.startsWith("mailto:")) return "email_click"
    if (href.includes("drive.google.com")) return "resume_open"
    if (href.includes("linkedin.com")) return "linkedin_click"
    if (href.includes("behance.net")) return "behance_click"
    return null
}

const SECTIONS = ["work", "contact"]

/** Sends section_view once per section per visit. Re-run after each page change: sections differ per page. */
export function watchSections() {
    if (!window.gtag || !("IntersectionObserver" in window)) return () => {}
    const seen = new Set<string>()
    const io = new IntersectionObserver(
        (entries) => {
            for (const e of entries) {
                if (!e.isIntersecting || seen.has(e.target.id)) continue
                seen.add(e.target.id)
                track("section_view", { section: e.target.id })
                io.unobserve(e.target)
            }
        },
        { threshold: 0.25 }
    )
    for (const id of SECTIONS) {
        const el = document.getElementById(id)
        if (el) io.observe(el)
    }
    return () => io.disconnect()
}

export function startAnalytics() {
    const id = import.meta.env.VITE_GA_ID as string | undefined
    if (!import.meta.env.PROD || !id) return

    window.dataLayer = window.dataLayer || []
    window.gtag = function () {
        // gtag expects the arguments object itself, not an array
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer.push(arguments)
    }
    window.gtag("js", new Date())
    // Page views are sent by hand (trackPage) so each one carries the right title.
    window.gtag("config", id, { send_page_view: false })

    const script = document.createElement("script")
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`
    document.head.appendChild(script)

    // One listener covers resume, LinkedIn, Behance and email links anywhere on the site.
    document.addEventListener(
        "click",
        (e) => {
            const a = (e.target as Element | null)?.closest?.("a")
            const event = a && linkEvent(a.getAttribute("href") ?? "")
            if (event) track(event, { link_text: (a.textContent ?? "").trim().slice(0, 80) })
        },
        true
    )
}
