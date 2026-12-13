import { useId, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { FAQS } from "../data/site"
import { usePrefersReducedMotion } from "../lib/hooks"
import "./Faq.css"

/** FAQ accordion from the left bar. One item open at a time; click again to close. */
export default function Faq() {
    const [open, setOpen] = useState<number | null>(null)
    const reduced = usePrefersReducedMotion()
    const baseId = useId()
    const transition = reduced ? { duration: 0 } : { type: "spring" as const, duration: 0.4, bounce: 0 }

    return (
        <div className="faq">
            <div className="faq__head b b-t">
                <h2 className="faq__heading t-h6">FAQ</h2>
            </div>
            <div className="faq__list b b-b">
                {FAQS.map((item, i) => {
                    const isOpen = open === i
                    const panelId = `${baseId}-panel-${i}`
                    const buttonId = `${baseId}-button-${i}`
                    return (
                        <div className="faq__item b b-t" key={item.q} data-open={isOpen}>
                            <button
                                type="button"
                                id={buttonId}
                                className="faq__question"
                                aria-expanded={isOpen}
                                aria-controls={panelId}
                                onClick={() => setOpen(isOpen ? null : i)}
                            >
                                <span className="faq__question-text">{item.q}</span>
                                <span className="faq__icon b b-all" aria-hidden="true">
                                    <span className="faq__icon-line faq__icon-line--h" />
                                    <span className="faq__icon-line faq__icon-line--v" />
                                </span>
                            </button>
                            <AnimatePresence initial={false}>
                                {isOpen && (
                                    <motion.div
                                        id={panelId}
                                        role="region"
                                        aria-labelledby={buttonId}
                                        className="faq__panel"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={transition}
                                    >
                                        <p className="faq__answer">{item.a}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
