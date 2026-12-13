import { useEffect, type CSSProperties, type ReactNode } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import { useFinePointer, usePrefersReducedMotion } from "../lib/hooks"

type ParallaxFloatingProps = {
    children?: ReactNode
    /** Max travel in px when the pointer is at the viewport edge. */
    distance?: number
    /** "toward" follows the pointer, "away" moves against it. */
    direction?: "toward" | "away"
    /** 0-100; higher = slower, floatier follow. */
    smoothing?: number
    className?: string
    style?: CSSProperties
}

/**
 * Mouse parallax wrapper (rebuild of the "Parallax Floating" marketplace component).
 * offset = (pointer - viewport centre) / (viewport / 2) * distance, eased with a
 * spring of damping 100 and stiffness mapped from `smoothing` (0 -> 2000, 100 -> 50).
 */
export default function ParallaxFloating({
    children,
    distance = 25,
    direction = "away",
    smoothing = 50,
    className,
    style,
}: ParallaxFloatingProps) {
    const fine = useFinePointer()
    const reduced = usePrefersReducedMotion()
    const enabled = fine && !reduced

    const targetX = useMotionValue(0)
    const targetY = useMotionValue(0)
    const spring = { damping: 100, stiffness: 2000 + (smoothing / 100) * (50 - 2000) }
    const x = useSpring(targetX, spring)
    const y = useSpring(targetY, spring)
    const transform = useTransform([x, y], ([vx, vy]) => {
        // --parallax-rotate lets CSS give the element a resting tilt per breakpoint
        return `translate(${(vx as number).toFixed(3)}px, ${(vy as number).toFixed(3)}px) rotate(var(--parallax-rotate, 0deg))`
    })

    useEffect(() => {
        if (!enabled) {
            targetX.set(0)
            targetY.set(0)
            return
        }
        const amount = distance * (direction === "away" ? -1 : 1)
        const onMove = (e: MouseEvent) => {
            const cx = window.innerWidth / 2
            const cy = window.innerHeight / 2
            targetX.set(((e.clientX - cx) / cx) * amount)
            targetY.set(((e.clientY - cy) / cy) * amount)
        }
        window.addEventListener("mousemove", onMove, { passive: true })
        return () => window.removeEventListener("mousemove", onMove)
    }, [enabled, distance, direction, targetX, targetY])

    return (
        <motion.div className={className} style={{ ...style, transform }}>
            {children}
        </motion.div>
    )
}
