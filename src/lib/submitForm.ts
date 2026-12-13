/**
 * Form submission stub.
 *
 * The Framer site used Framer's built-in forms, which have no backend that can be
 * copied over. Until a backend is chosen this logs the payload and resolves, so the
 * UI can show its loading -> success states.
 *
 * TODO(owner): choose form backend. Replace the body of `submitForm` with a real
 * request (for example a POST to Formspree / Basin / Netlify Forms, or your own API
 * route) and throw on a non-OK response so the button shows its error state.
 */

export type FormId = "contact" | "feedback"

export type FormPayload = {
    form: FormId
    fields: Record<string, string>
}

export type SubmitResult = { ok: true; skipped?: boolean }

export async function submitForm(payload: FormPayload, honeypot = ""): Promise<SubmitResult> {
    // Bots fill hidden fields; real people never see this one. Pretend it worked.
    if (honeypot.trim() !== "") return { ok: true, skipped: true }

    // eslint-disable-next-line no-console
    console.info("[submitForm] stub — no backend configured yet", payload)
    await new Promise((resolve) => setTimeout(resolve, 700))
    return { ok: true }
}
