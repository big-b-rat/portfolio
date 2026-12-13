import "./SubmitButton.css"

export type SubmitState = "idle" | "loading" | "success" | "error"

const LABELS: Record<SubmitState, string> = {
    idle: "Submit",
    loading: "Sending",
    success: "Thank you",
    error: "Something went wrong",
}

/** Form button with the four states of the Framer form button (default / loading / success / error). */
export default function SubmitButton({ state }: { state: SubmitState }) {
    return (
        <button
            type="submit"
            className="submit b b-all"
            data-state={state}
            disabled={state === "loading"}
            aria-live="polite"
        >
            {state === "loading" ? (
                <>
                    <span className="submit__spinner" aria-hidden="true" />
                    <span className="sr-only">{LABELS.loading}</span>
                </>
            ) : (
                <span className="t-h4">{LABELS[state]}</span>
            )}
        </button>
    )
}
