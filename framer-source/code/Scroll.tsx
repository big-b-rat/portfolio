import { Override } from "framer"
import { useEffect, useState } from "react"

export function ScrollDelay(): Override {
    const [allowScroll, setAllowScroll] = useState(false)

    useEffect(() => {
        // Prevent scrolling on mount
        document.body.style.overflow = "hidden"

        // Set timeout to allow scrolling after 5 seconds
        const timer = setTimeout(() => {
            setAllowScroll(true)
            document.body.style.overflow = "auto"
        }, 2000)

        return () => {
            clearTimeout(timer)
            // Reset overflow when component unmounts
            document.body.style.overflow = "auto"
        }
    }, [])

    return {
        // This prevents wheel/touch scrolling during the delay
        onWheel: allowScroll ? undefined : (e) => e.preventDefault(),
        onTouchMove: allowScroll ? undefined : (e) => e.preventDefault(),
    }
}
