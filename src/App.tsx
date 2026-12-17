import { useEffect } from "react"
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom"
import Cursor from "./components/Cursor"
import About from "./pages/About"
import Home from "./pages/Home"
import { trackPage, watchSections } from "./lib/analytics"

/** Scroll to the #section in the URL after navigation, or to the top when there is none. */
function ScrollManager() {
    const { pathname, hash } = useLocation()
    useEffect(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        if (hash) {
            // wait a frame so the destination page has laid out
            const id = window.requestAnimationFrame(() => {
                const el = document.getElementById(decodeURIComponent(hash.slice(1)))
                el?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" })
            })
            return () => window.cancelAnimationFrame(id)
        }
        window.scrollTo(0, 0)
    }, [pathname, hash])
    return null
}

/** Sends a page_view for every page, then watches that page's sections. */
function PageTracker() {
    const { pathname } = useLocation()
    useEffect(() => {
        trackPage(pathname)
        // wait a frame so the new page's sections are in the DOM
        let stop = () => {}
        const id = window.requestAnimationFrame(() => (stop = watchSections()))
        return () => {
            window.cancelAnimationFrame(id)
            stop()
        }
    }, [pathname])
    return null
}

export default function App() {
    return (
        <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "") || "/"}>
            <ScrollManager />
            <PageTracker />
            <Cursor />
            <Routes>
                <Route path="/" element={<Home withIntro />} />
                <Route path="/home" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    )
}
