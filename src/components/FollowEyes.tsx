import { useEffect, useRef, useState } from "react"
import { motion } from "framer-motion"
import { usePrefersReducedMotion } from "../lib/hooks"

type FollowEyesProps = {
    eyeColor?: string
    pupilColor?: string
    eyeSize?: number
    pupilSize?: number
    eyeSpacing?: number
    /** Spring stiffness for the pupils. */
    trackingSpeed?: number
    /** How far the pupil may travel, as a % of the free space inside the eye. */
    trackingRange?: number
    blinkInterval?: number
}

type Point = { x: number; y: number }
const ZERO: Point = { x: 0, y: 0 }

/**
 * Two eyes whose pupils follow the pointer and blink every few seconds
 * (port of the Framer "FollowEyes" code component, two-eye mode).
 */
export default function FollowEyes({
    eyeColor = "#fff",
    pupilColor = "#000",
    eyeSize = 29,
    pupilSize: rawPupil = 10,
    eyeSpacing = 7,
    trackingSpeed = 230,
    trackingRange = 90,
    blinkInterval = 3000,
}: FollowEyesProps) {
    const reduced = usePrefersReducedMotion()
    const ref = useRef<HTMLDivElement>(null)
    const [left, setLeft] = useState<Point>(ZERO)
    const [right, setRight] = useState<Point>(ZERO)
    const [blinking, setBlinking] = useState(false)

    const pupilSize = Math.min(rawPupil, eyeSize * 0.8)
    const maxDistance = ((eyeSize - pupilSize) / 2) * (trackingRange / 100)

    useEffect(() => {
        if (reduced) return
        let off: number | undefined
        const id = window.setInterval(() => {
            setBlinking(true)
            off = window.setTimeout(() => setBlinking(false), 200)
        }, blinkInterval)
        return () => {
            window.clearInterval(id)
            window.clearTimeout(off)
        }
    }, [blinkInterval, reduced])

    useEffect(() => {
        const onMove = (e: MouseEvent) => {
            const el = ref.current
            if (!el) return
            const rect = el.getBoundingClientRect()
            const mx = e.clientX - (rect.left + rect.width / 2)
            const my = e.clientY - (rect.top + rect.height / 2)
            const pos = (eyeOffsetX: number): Point => {
                const rx = mx - eyeOffsetX
                const d = Math.hypot(rx, my)
                if (d === 0) return ZERO
                const c = Math.min(d, maxDistance)
                const a = Math.atan2(my, rx)
                return { x: Math.cos(a) * c, y: Math.sin(a) * c }
            }
            setLeft(pos(-eyeSpacing / 2))
            setRight(pos(eyeSpacing / 2))
        }
        window.addEventListener("mousemove", onMove, { passive: true })
        return () => window.removeEventListener("mousemove", onMove)
    }, [eyeSpacing, maxDistance])

    const eye = (p: Point, key: string) => (
        <div key={key} style={{ width: eyeSize, height: eyeSize, borderRadius: "50%", overflow: "hidden" }}>
            <motion.div
                style={{
                    width: eyeSize,
                    height: eyeSize,
                    borderRadius: "50%",
                    backgroundColor: eyeColor,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                }}
                animate={{ scaleY: blinking ? 0.3 : 1 }}
                transition={{ duration: 0.1, ease: "easeInOut" }}
            >
                <motion.div
                    style={{
                        width: pupilSize,
                        height: pupilSize,
                        borderRadius: "50%",
                        backgroundColor: pupilColor,
                        opacity: blinking ? 0 : 1,
                    }}
                    animate={{ x: p.x, y: p.y }}
                    transition={{ type: "spring", stiffness: trackingSpeed, damping: 20 }}
                />
            </motion.div>
        </div>
    )

    return (
        <div
            ref={ref}
            aria-hidden="true"
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: eyeSpacing,
                width: eyeSize * 2 + eyeSpacing,
                height: eyeSize,
            }}
        >
            {eye(left, "l")}
            {eye(right, "r")}
        </div>
    )
}
