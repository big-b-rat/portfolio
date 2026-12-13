import { useCallback, useMemo, useRef, useState, type ChangeEvent, type KeyboardEvent } from "react"
import { motion } from "framer-motion"
import "./Passwordle.css"

type LetterStatus = "correct" | "present" | "absent" | "empty"
type GameStatus = "" | "success" | "fail"

function getLetterStatuses(guess: string, answer: string): LetterStatus[] {
    const result: LetterStatus[] = Array(5).fill("absent")
    const used: boolean[] = Array(5).fill(false)
    for (let i = 0; i < 5; i++) {
        if (guess[i] === answer[i]) {
            result[i] = "correct"
            used[i] = true
        }
    }
    for (let i = 0; i < 5; i++) {
        if (result[i] === "correct") continue
        for (let j = 0; j < 5; j++) {
            if (!used[j] && guess[i] === answer[j]) {
                result[i] = "present"
                used[j] = true
                break
            }
        }
    }
    return result
}

type PasswordleProps = {
    title?: string
    word?: string
    maxAttempts?: number
}

/**
 * Wordle-style mini game from the left bar (port of the Framer "Passwordle" code
 * component with the instance's settings: word "Buyer", 5 attempts, 32px tiles).
 * Click the board to focus it, type a five-letter guess and press Enter.
 */
export default function Passwordle({ title = "TYPE TO PLAY WORDLE", word = "Buyer", maxAttempts = 5 }: PasswordleProps) {
    const answer = word.trim().toUpperCase().slice(0, 5)

    const [guesses, setGuesses] = useState<string[]>([])
    const [current, setCurrent] = useState("")
    const [status, setStatus] = useState<GameStatus>("")
    const [focused, setFocused] = useState(false)
    const inputRef = useRef<HTMLInputElement>(null)

    const typeLetter = useCallback((ch: string) => {
        setCurrent((c) => (c.length < 5 ? c + ch.toUpperCase() : c))
    }, [])

    const submit = useCallback(() => {
        if (current.length !== 5 || status !== "") return
        const next = [...guesses, current]
        setGuesses(next)
        if (current === answer) setStatus("success")
        else if (next.length >= maxAttempts) setStatus("fail")
        setCurrent("")
    }, [answer, current, guesses, maxAttempts, status])

    const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (status !== "" || guesses.length >= maxAttempts) return
        if (e.ctrlKey || e.metaKey || e.altKey) return
        if (e.key === "Backspace") {
            e.preventDefault()
            setCurrent((c) => c.slice(0, -1))
        } else if (e.key === "Enter") {
            e.preventDefault()
            submit()
        } else if (/^[a-zA-Z]$/.test(e.key)) {
            e.preventDefault()
            typeLetter(e.key)
        }
    }

    /** Fallback for on-screen keyboards that don't report usable key names. */
    const onChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (status !== "") return
        for (const ch of e.target.value) if (/^[a-zA-Z]$/.test(ch)) typeLetter(ch)
        e.target.value = ""
    }

    const rows = useMemo(() => {
        const out: { guess: string; statuses: LetterStatus[]; submitted: boolean }[] = []
        for (let i = 0; i < maxAttempts; i++) {
            if (i < guesses.length) {
                out.push({ guess: guesses[i], statuses: getLetterStatuses(guesses[i], answer), submitted: true })
            } else if (i === guesses.length && status === "") {
                out.push({ guess: current.padEnd(5, " "), statuses: Array(5).fill("empty"), submitted: false })
            } else {
                out.push({ guess: " ".repeat(5), statuses: Array(5).fill("empty"), submitted: false })
            }
        }
        return out
    }, [guesses, current, maxAttempts, answer, status])

    const announce =
        status === "success"
            ? "Correct — you guessed the word."
            : status === "fail"
              ? "Out of attempts."
              : guesses.length
                ? `Guess ${guesses.length} of ${maxAttempts} entered.`
                : ""

    return (
        <div className="wordle" data-cursor="hover" onClick={() => inputRef.current?.focus()}>
            <input
                ref={inputRef}
                className="wordle__input"
                type="text"
                inputMode="text"
                autoCapitalize="characters"
                autoComplete="off"
                autoCorrect="off"
                spellCheck={false}
                aria-label="Wordle guess: type a five-letter word and press Enter"
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                onKeyDown={onKeyDown}
                onChange={onChange}
            />

            <div className="wordle__head">
                <div className="wordle__title">{title}</div>
            </div>

            <div className="wordle__grid" aria-hidden="true">
                {rows.map((row, i) => {
                    const isCurrentRow = i === guesses.length && status === ""
                    return (
                        <div className="wordle__row" key={i}>
                            {row.guess.split("").map((ch, j) => {
                                const st = row.statuses[j]
                                const flip = row.submitted && st !== "empty"
                                const selected = isCurrentRow && focused && j === current.length
                                return (
                                    <motion.div
                                        key={j}
                                        className={`wordle__tile wordle__tile--${st}`}
                                        animate={flip ? { rotateY: 360 } : {}}
                                        transition={flip ? { duration: 0.7, delay: j * 0.08 } : undefined}
                                    >
                                        {selected ? <span className="wordle__caret" /> : ch.trim()}
                                    </motion.div>
                                )
                            })}
                        </div>
                    )
                })}
            </div>

            <p className="sr-only" role="status" aria-live="polite">
                {announce}
            </p>
        </div>
    )
}
