import { useEffect, useRef, useState, type FormEvent } from "react"
import { submitForm, type FormId } from "../lib/submitForm"
import SubmitButton, { type SubmitState } from "./SubmitButton"

/** Shared submit lifecycle: idle -> loading -> success/error -> back to idle. */
function useSubmit(form: FormId) {
    const [state, setState] = useState<SubmitState>("idle")
    const resetTimer = useRef<number | undefined>(undefined)
    useEffect(() => () => window.clearTimeout(resetTimer.current), [])

    const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (state === "loading") return
        const el = e.currentTarget
        const data = new FormData(el)
        const honeypot = String(data.get("website") ?? "")
        const fields: Record<string, string> = {}
        data.forEach((value, key) => {
            if (key !== "website") fields[key] = String(value)
        })
        setState("loading")
        try {
            await submitForm({ form, fields }, honeypot)
            setState("success")
            el.reset()
        } catch {
            setState("error")
        }
        window.clearTimeout(resetTimer.current)
        resetTimer.current = window.setTimeout(() => setState("idle"), 4000)
    }
    return { state, onSubmit }
}

/** One hidden field no person will fill in; bots usually do. */
function Honeypot() {
    return (
        <label className="hp-field" aria-hidden="true">
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
    )
}

export function ContactForm() {
    const { state, onSubmit } = useSubmit("contact")
    return (
        <form className="cg-form" onSubmit={onSubmit}>
            <label className="cg-field b b-all">
                <span className="sr-only">Your mail id</span>
                <input type="email" name="email" placeholder="Your mail id*" required autoComplete="email" />
            </label>
            <label className="cg-field b b-all">
                <span className="sr-only">Your message (optional)</span>
                <input type="text" name="message" placeholder="Your message here (optional)" autoComplete="off" />
            </label>
            <SubmitButton state={state} />
            <Honeypot />
        </form>
    )
}

export function FeedbackForm() {
    const { state, onSubmit } = useSubmit("feedback")
    return (
        <form className="cg-form" onSubmit={onSubmit}>
            <label className="cg-field cg-field--area b b-all">
                <span className="sr-only">First thing you'd improve</span>
                <textarea name="feedback" placeholder="First thing you'd improve is..." required />
            </label>
            <SubmitButton state={state} />
            <Honeypot />
        </form>
    )
}
