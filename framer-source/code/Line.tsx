import { useEffect, useRef } from "react"
import { Override } from "framer"

// Shared store for DOM refs
const shared = {
    startEl: null as HTMLElement | null,
    endEl: null as HTMLElement | null,
}

// 🟣 Override for the first draggable stack
export function StartNode(): Override {
    return {
        drag: true,
        ref(el) {
            if (el) shared.startEl = el
        },
    }
}

// 🔵 Override for the second draggable stack
export function EndNode(): Override {
    return {
        drag: true,
        ref(el) {
            if (el) shared.endEl = el
        },
    }
}

// 🔗 Override for the line component
export function ConnectorLine(): Override {
    const ref = useRef<SVGPathElement>(null)

    useEffect(() => {
        const update = () => {
            const from = shared.startEl
            const to = shared.endEl

            if (!from || !to || !ref.current) return

            const fromRect = from.getBoundingClientRect()
            const toRect = to.getBoundingClientRect()

            const x1 = fromRect.left + fromRect.width / 2
            const y1 = fromRect.top + fromRect.height / 2

            const x2 = toRect.left + toRect.width / 2
            const y2 = toRect.top + toRect.height / 2

            ref.current.setAttribute("d", `M ${x1},${y1} L ${x2},${y2}`)

            requestAnimationFrame(update)
        }

        update()
    }, [])

    return {
        children: (
            <svg
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    width: "100vw",
                    height: "100vh",
                    pointerEvents: "none",
                    zIndex: 1000,
                }}
            >
                <path ref={ref} stroke="#00f" strokeWidth={2} fill="none" />
            </svg>
        ),
    }
}
