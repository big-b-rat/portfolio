import { useEffect, useState } from "react"

/** Tracks a media query; SSR-safe default is `false`. */
export function useMediaQuery(query: string): boolean {
    const [matches, setMatches] = useState(() =>
        typeof window !== "undefined" ? window.matchMedia(query).matches : false
    )
    useEffect(() => {
        const mq = window.matchMedia(query)
        const onChange = () => setMatches(mq.matches)
        onChange()
        mq.addEventListener("change", onChange)
        return () => mq.removeEventListener("change", onChange)
    }, [query])
    return matches
}

export const usePrefersReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)")

/** True on devices with a mouse-like pointer (custom cursor, hover previews, parallax). */
export const useFinePointer = () => useMediaQuery("(hover: hover) and (pointer: fine)")

/** Framer breakpoints: Desktop >=1200, Tablet 774-1199, Phone 615-773, iPhones <=614. */
export const BREAKPOINTS = { desktop: 1200, tablet: 774, phone: 615 } as const
