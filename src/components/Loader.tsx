import { useEffect, useState } from "react"
import { animate, motion } from "framer-motion"
import "./Loader.css"

type Phase = "counting" | "leaving" | "done"

/** Timings from the Framer "Animation loader": count + bar 1s, hold until 1.5s, 0.6s exit. */
const COUNT_S = 1
const HOLD_MS = 1500
const EXIT_S = 0.6

/**
 * Intro loader shown on "/" only: a pink panel with the name, a bar that draws across
 * and a 0 -> 100% counter, which then lifts away with a rounded bottom edge.
 */
export default function Loader({ onDone }: { onDone?: () => void }) {
    const [phase, setPhase] = useState<Phase>("counting")
    const [count, setCount] = useState(0)

    useEffect(() => {
        document.documentElement.classList.remove("intro-pending")
        const controls = animate(0, 100, {
            type: "spring",
            duration: COUNT_S,
            bounce: 0,
            onUpdate: (v) => setCount(Math.round(v)),
        })
        const t = window.setTimeout(() => setPhase("leaving"), HOLD_MS)
        return () => {
            controls.stop()
            window.clearTimeout(t)
        }
    }, [])

    if (phase === "done") return null

    const leaving = phase === "leaving"

    return (
        <div className="loader" aria-hidden="true">
            <motion.div
                className="loader__panel"
                initial={false}
                animate={leaving ? { y: "calc(-100vh - 8px)", borderRadius: "50%" } : { y: 0, borderRadius: "0%" }}
                transition={{ duration: EXIT_S, ease: [0.83, 0.05, 0.25, 0.98] }}
                onAnimationComplete={() => {
                    if (leaving) {
                        setPhase("done")
                        onDone?.()
                    }
                }}
            >
                <div className="loader__content">
                    <div className="loader__top">
                        <div className="loader__name b b-all">
                            <span className="t-h1">Bhavika Rathore</span>
                        </div>
                    </div>

                    <div className="loader__middle">
                        <motion.div
                            className="loader__bar"
                            initial={{ width: "1px", backgroundColor: "rgb(0, 0, 0)" }}
                            animate={{ width: "100%", backgroundColor: "rgb(20, 39, 77)" }}
                            transition={{ duration: COUNT_S, ease: [0.12, 0.23, 0.5, 1] }}
                        />
                    </div>

                    <div className="loader__counter">
                        <span className="loader__number">
                            {count}
                            <span className="loader__percent">%</span>
                        </span>
                    </div>
                </div>
            </motion.div>
        </div>
    )
}
