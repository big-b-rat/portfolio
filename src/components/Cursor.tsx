import { useEffect, useRef, useState } from "react"
import { CURSOR_ARROW, CURSOR_HAND } from "./cursorArt"
import { useFinePointer } from "../lib/hooks"
import "./Cursor.css"

/** Elements that switch the cursor to its "hover" (hand) variant. */
const HOVER_SELECTOR = 'a, button, [role="button"], label, summary, [data-cursor="hover"]'

/**
 * Custom cursor (rebuild of the Framer "Cursor" component, pink variants).
 * An arrow by default and a hand over anything clickable. Only mounts for mouse-like
 * pointers; touch devices keep their native behaviour.
 */
export default function Cursor() {
    const fine = useFinePointer()
    const ref = useRef<HTMLDivElement>(null)
    const [hover, setHover] = useState(false)
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        if (!fine) return
        const root = document.documentElement
        root.classList.add("has-custom-cursor")

        const onMove = (e: PointerEvent) => {
            if (e.pointerType === "touch") return
            const el = ref.current
            if (el) el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
            setVisible(true)
            const target = e.target as Element | null
            setHover(!!target?.closest?.(HOVER_SELECTOR))
        }
        const onLeave = () => setVisible(false)
        const onEnter = () => setVisible(true)

        window.addEventListener("pointermove", onMove, { passive: true })
        document.documentElement.addEventListener("mouseleave", onLeave)
        document.documentElement.addEventListener("mouseenter", onEnter)
        return () => {
            root.classList.remove("has-custom-cursor")
            window.removeEventListener("pointermove", onMove)
            document.documentElement.removeEventListener("mouseleave", onLeave)
            document.documentElement.removeEventListener("mouseenter", onEnter)
        }
    }, [fine])

    if (!fine) return null

    return (
        <div ref={ref} className="cursor" data-visible={visible} data-hover={hover} aria-hidden="true">
            <svg
                className="cursor__art cursor__art--arrow"
                width="24"
                height="24"
                viewBox="0 0 25 26"
                fill="none"
                preserveAspectRatio="none"
                dangerouslySetInnerHTML={{ __html: CURSOR_ARROW }}
            />
            <svg
                className="cursor__art cursor__art--hand"
                width="24"
                height="24"
                viewBox="0 0 25 26"
                fill="none"
                preserveAspectRatio="none"
                dangerouslySetInnerHTML={{ __html: CURSOR_HAND }}
            />
        </div>
    )
}
