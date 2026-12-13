// Passwordle: Wordle-style password challenge with mobile/tablet keyboard focus on press
import {
    useState,
    useMemo,
    useCallback,
    useEffect,
    useRef,
    startTransition,
} from "react"
import {
    addPropertyControls,
    ControlType,
    RenderTarget,
    useIsStaticRenderer,
} from "framer"
import { motion } from "framer-motion"

const defaultWord = "APPLE"
const defaultRedirect = ""

const defaultColors = {
    correct: "#6aaa64",
    present: "#c9b458",
    absent: "#787c7e",
    empty: "#d3d6da",
    text: "#222",
    background: "#fff",
}

const defaultFont = {
    fontSize: 32,
    variant: "Bold",
    letterSpacing: "0.1em",
    lineHeight: "1em",
}

function getLetterStatuses(guess, answer) {
    const result = Array(5).fill("absent")
    const answerArr = answer.split("")
    const guessArr = guess.split("")
    const used = Array(5).fill(false)

    for (let i = 0; i < 5; i++) {
        if (guessArr[i] === answerArr[i]) {
            result[i] = "correct"
            used[i] = true
        }
    }

    for (let i = 0; i < 5; i++) {
        if (result[i] === "correct") continue
        for (let j = 0; j < 5; j++) {
            if (!used[j] && guessArr[i] === answerArr[j]) {
                result[i] = "present"
                used[j] = true
                break
            }
        }
    }

    return result
}

/**
 * Passwordle
 *
 * @framerIntrinsicWidth 350
 * @framerIntrinsicHeight 450
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */

export default function Passwordle(props) {
    const {
        word = defaultWord,
        redirectUrl = defaultRedirect,
        maxAttempts = 5,

        tileSize = 48,
        letterSize = 28,
        titleSize = 20,

        correctColor,
        presentColor,
        absentColor,
        emptyColor,
        textColor,
        backgroundColor,

        font,
        style,

        title = "Passwordle",
        hintText = "",
        hintColor = "#B83B3B",
        hintSize = 14,

        winText = "I guess we're fam",
        failText = "Oops, try again!",
        revealTitle = "Word: ",

        openRedirectInNewTab = false,
    } = props

    const answer = word.trim().toUpperCase().slice(0, 5)

    const [guesses, setGuesses] = useState([])
    const [current, setCurrent] = useState("")
    const [status, setStatus] = useState("")
    const [error, setError] = useState("")
    const [focused, setFocused] = useState(false)

    const inputRef = useRef(null)

    useEffect(() => {
        if (status !== "") return

        function onKeyDown(e) {
            const target = RenderTarget.current()

            if (
                target !== RenderTarget.preview &&
                target !== RenderTarget.canvas
            )
                return

            // Only accept typing once the puzzle has been clicked/focused
            // (the blinking cursor is showing). No focus = ignore keystrokes.
            if (!focused) return

            if (e.ctrlKey || e.metaKey || e.altKey) return
            if (guesses.length >= maxAttempts) return

            if (e.key === "Backspace") {
                if (current.length > 0)
                    startTransition(() => setCurrent(current.slice(0, -1)))
                setError("")
            } else if (/^[a-zA-Z]$/.test(e.key)) {
                if (current.length < 5)
                    startTransition(() =>
                        setCurrent(current + e.key.toUpperCase())
                    )
                setError("")
            } else if (e.key === "Enter") {
                if (current.length === 5) {
                    if (current === answer) {
                        startTransition(() => {
                            setGuesses([...guesses, current])
                            setStatus("success")
                        })

                        const hasRedirect =
                            typeof redirectUrl === "string" &&
                            redirectUrl.trim().length > 0

                        if (hasRedirect) {
                            setTimeout(() => {
                                if (typeof window !== "undefined") {
                                    if (openRedirectInNewTab) {
                                        window.open(redirectUrl, "_blank")
                                    } else {
                                        window.location.href = redirectUrl
                                    }
                                }
                            }, 800)
                        }
                    } else {
                        startTransition(() => setGuesses([...guesses, current]))

                        if (guesses.length + 1 >= maxAttempts) {
                            setStatus("fail")
                        }
                    }

                    startTransition(() => setCurrent(""))
                }
            }
        }

        window.addEventListener("keydown", onKeyDown)
        return () => window.removeEventListener("keydown", onKeyDown)
    }, [
        current,
        guesses,
        answer,
        maxAttempts,
        status,
        redirectUrl,
        openRedirectInNewTab,
        focused,
    ])

    const handleContainerClick = useCallback(() => {
        if (inputRef.current) inputRef.current.focus()
    }, [])

    const handleFocus = useCallback(() => setFocused(true), [])
    const handleBlur = useCallback(() => setFocused(false), [])

    const isStatic = useIsStaticRenderer()

    const rows = useMemo(() => {
        const out = []

        for (let i = 0; i < maxAttempts; i++) {
            if (i < guesses.length) {
                const guess = guesses[i]
                const statuses = getLetterStatuses(guess, answer)
                out.push({ guess, statuses, submitted: true })
            } else if (
                i === guesses.length &&
                status !== "success" &&
                status !== "fail"
            ) {
                out.push({
                    guess: current.padEnd(5, " "),
                    statuses: Array(5).fill("empty"),
                    submitted: false,
                })
            } else {
                out.push({
                    guess: " ".repeat(5),
                    statuses: Array(5).fill("empty"),
                    submitted: false,
                })
            }
        }

        return out
    }, [guesses, current, maxAttempts, answer, status])

    const colorMap = {
        correct: correctColor || defaultColors.correct,
        present: presentColor || defaultColors.present,
        absent: absentColor || defaultColors.absent,
        empty: emptyColor || defaultColors.empty,
    }

    return (
        <div
            style={{
                ...style,
                background: backgroundColor || defaultColors.background,
                color: textColor || defaultColors.text,
                padding: 24,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 16,
                position: "relative",
                width: "100%",
                height: "auto",
                boxSizing: "border-box",
            }}
            tabIndex={-1}
            onClick={handleContainerClick}
        >
            <input
                ref={inputRef}
                type="text"
                onFocus={handleFocus}
                onBlur={handleBlur}
                style={{
                    position: "absolute",
                    opacity: 0,
                    width: 0,
                    height: 0,
                }}
            />

            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 12,
                }}
            >
                <div
                    style={{
                        fontWeight: 700,
                        fontSize: titleSize,
                        ...font,
                    }}
                >
                    {title}
                </div>

                {hintText ? (
                    <div
                        style={{
                            fontSize: hintSize,
                            color: hintColor,
                            textAlign: "center",
                            lineHeight: 1.4,
                        }}
                    >
                        {hintText}
                    </div>
                ) : null}
            </div>

            <div
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    width: "100%",
                    maxWidth: 300,
                    alignItems: "center",
                }}
            >
                {rows.map((row, i) => {
                    const isCurrentRow = i === guesses.length && status === ""

                    return (
                        <div key={i} style={{ display: "flex", gap: 6 }}>
                            {row.guess.split("").map((ch, j) => {
                                const shouldFlip =
                                    row.submitted && row.statuses[j] !== "empty"

                                const isSelected =
                                    isCurrentRow &&
                                    focused &&
                                    j === current.length

                                const tileStyle = {
                                    width: tileSize,
                                    height: tileSize,
                                    background: colorMap[row.statuses[j]],
                                    color: textColor || defaultColors.text,
                                    borderRadius: 0,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: letterSize,
                                    fontWeight: 700,
                                    textTransform: "uppercase",
                                    position: "relative",
                                    border:
                                        row.statuses[j] === "empty"
                                            ? `1.5px solid #bbb`
                                            : "none",
                                    ...font,
                                }

                                const cursor = isSelected ? (
                                    <motion.div
                                        animate={{ opacity: [1, 1, 0, 0] }}
                                        transition={{
                                            duration: 1,
                                            repeat: Infinity,
                                            ease: "linear",
                                            times: [0, 0.5, 0.5, 1],
                                        }}
                                        style={{
                                            width: 2,
                                            height: letterSize * 0.6,
                                            background: "#B83B3B",
                                        }}
                                    />
                                ) : null

                                if (isStatic) {
                                    return (
                                        <div key={j} style={tileStyle}>
                                            {ch}
                                        </div>
                                    )
                                }

                                return (
                                    <motion.div
                                        key={j}
                                        animate={
                                            shouldFlip
                                                ? {
                                                      rotateY: 360,
                                                      transition: {
                                                          duration: 0.7,
                                                          delay: j * 0.08,
                                                      },
                                                  }
                                                : {}
                                        }
                                        style={tileStyle}
                                    >
                                        {cursor || ch}
                                    </motion.div>
                                )
                            })}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

addPropertyControls(Passwordle, {
    title: {
        type: ControlType.String,
        title: "Title",
        defaultValue: "Passwordle",
    },

    titleSize: {
        type: ControlType.Number,
        title: "Title Size",
        defaultValue: 20,
        min: 12,
        max: 72,
    },

    word: {
        type: ControlType.String,
        title: "Password Word",
        defaultValue: defaultWord,
    },

    redirectUrl: {
        type: ControlType.String,
        title: "Redirect URL",
        defaultValue: "",
        placeholder: "No redirect",
    },

    maxAttempts: {
        type: ControlType.Number,
        title: "Max Attempts",
        defaultValue: 5,
        min: 3,
        max: 10,
    },

    tileSize: {
        type: ControlType.Number,
        title: "Tile Size",
        defaultValue: 48,
        min: 24,
        max: 120,
    },

    letterSize: {
        type: ControlType.Number,
        title: "Letter Size",
        defaultValue: 28,
        min: 12,
        max: 72,
    },

    correctColor: { type: ControlType.Color, title: "Correct Color" },
    presentColor: { type: ControlType.Color, title: "Present Color" },
    absentColor: { type: ControlType.Color, title: "Absent Color" },
    emptyColor: { type: ControlType.Color, title: "Empty Color" },

    textColor: { type: ControlType.Color, title: "Text Color" },
    backgroundColor: { type: ControlType.Color, title: "Background" },

    font: {
        type: ControlType.Font,
        title: "Font",
        controls: "extended",
        defaultFontType: "sans-serif",
        defaultValue: defaultFont,
    },
})
