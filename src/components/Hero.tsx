import { useEffect, useState, type CSSProperties } from "react"
import { HERO, asset } from "../data/site"
import "./Hero.css"

/** Entrance sequence offsets in seconds (relative to the reveal), from Rayo02Hero.tsx. */
const SEQ = {
    caption1: 0.15,
    caption2: 0.27,
    image: 0.42,
    text: 0.55,
    tagsStart: 0.7,
    tagsStep: 0.12,
    afterTagsGap: 0.16,
}

const STAR_PATH =
    "M78.4,38.4c0,0-11.8,0-15.8,0c-1.6,0-4.8-0.2-7.1-0.8c-2.3-0.6-4.3-0.8-6.3-2.4c-2-1.2-3.5-3.2-4.7-4.8 c-1.2-1.6-1.6-3.6-2-5.5c-0.3-1.5-0.7-4.3-0.8-5.9c-0.2-4.3,0-17.4,0-17.4C41.8,0.8,41,0,40.2,0s-1.6,0.8-1.6,1.6c0,0,0,13.1,0,17.4 c0,1.6-0.6,4.3-0.8,5.9c-0.3,2-0.8,4-2,5.5c-1.2,2-2.8,3.6-4.7,4.8s-4,1.8-6.3,2.4c-1.9,0.5-4.7,0.6-6.7,0.8c-3.9,0.4-16.6,0-16.6,0 C0.8,38.4,0,39.2,0,40c0,0.8,0.8,1.6,1.6,1.6c0,0,12.2,0,16.6,0c1.6,0,4.8,0.3,6.7,0.8c2.3,0.6,4.3,0.8,6.3,2.4 c1.6,1.2,3.2,2.8,4.3,4.4c1.2,2,2.1,3.9,2.4,6.3c0.2,1.7,0.7,4.7,0.8,6.7c0.2,4,0,16.2,0,16.2c0,0.8,0.8,1.6,1.6,1.6 s1.6-0.8,1.6-1.6c0,0,0-12.3,0-16.2c0-1.6,0.5-5.1,0.8-6.7c0.5-2.3,0.8-4.4,2.4-6.3c1.2-1.6,2.8-3.2,4.3-4.4c2-1.2,3.9-2,6.3-2.4 c1.8-0.3,5.1-0.7,7.1-0.8c3.5-0.2,15.8,0,15.8,0c0.8,0,1.6-0.8,1.6-1.6C80,39.2,79.2,38.4,78.4,38.4z"

type TileKind = "t1" | "t2" | "t3"

function Tile({ file, kind, slot }: { file: string; kind: TileKind; slot: string }) {
    return (
        <div className={`hero__tile-wrap hero__tile-wrap--${slot}`}>
            <div className={`hero__tile hero__tile--${kind}`}>
                <img src={asset(file)} alt="" loading="lazy" decoding="async" />
            </div>
        </div>
    )
}

function MarqueeItem() {
    return (
        <div className="hero__marquee-item">
            <p className="hero__marquee-text">{HERO.marqueeText}</p>
            <div className="hero__marquee-star">
                <svg viewBox="0 0 80 80" fill="currentColor">
                    <path d={STAR_PATH} />
                </svg>
            </div>
        </div>
    )
}

type HeroProps = {
    /** Delay before the entrance sequence starts. 1750 on "/" (after the loader), 0 on "/home". */
    revealDelay?: number
    /** "/home" swaps the second scroll tile for a different image. */
    tile2?: string
}

/**
 * Pinned hero: caption, a looping marquee behind the portrait and the tag rows stay
 * fixed for one viewport while eight project tiles scroll over them.
 *
 * Rebuilt from the site's Rayo02Hero wrapper. The Rayo template's own script threw on
 * load on the live site, so none of its GSAP/Lenis effects ever ran there — everything
 * visible is the CSS pin, marquee and entrance sequence reproduced here.
 */
export default function Hero({ revealDelay = 1750, tile2 }: HeroProps) {
    const [ready, setReady] = useState(revealDelay <= 0)
    const [scrollHintHidden, setScrollHintHidden] = useState(false)

    useEffect(() => {
        // Start at the top (unless the URL targets a section) so the pin begins cleanly.
        let topTimer: number | undefined
        try {
            if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual"
        } catch {
            /* ignore */
        }
        if (!window.location.hash) {
            window.scrollTo(0, 0)
            topTimer = window.setTimeout(() => window.scrollTo(0, 0), 200)
        }

        let revealTimer: number | undefined
        if (revealDelay > 0) revealTimer = window.setTimeout(() => setReady(true), revealDelay)
        else setReady(true)

        // The "Scroll to see" cue fades out one second after scrolling starts.
        let hideTimer: number | undefined
        const onScroll = () => {
            if (window.scrollY > 40) {
                if (hideTimer === undefined) {
                    hideTimer = window.setTimeout(() => {
                        setScrollHintHidden(true)
                        hideTimer = undefined
                    }, 1000)
                }
            } else {
                if (hideTimer !== undefined) {
                    window.clearTimeout(hideTimer)
                    hideTimer = undefined
                }
                setScrollHintHidden(false)
            }
        }
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => {
            window.removeEventListener("scroll", onScroll)
            window.clearTimeout(hideTimer)
            window.clearTimeout(topTimer)
            window.clearTimeout(revealTimer)
        }
    }, [revealDelay])

    let tagIndex = 0
    const tagDelay = () => `${(SEQ.tagsStart + SEQ.tagsStep * tagIndex++).toFixed(2)}s`

    const t = HERO.tiles
    const half = [0, 1, 2]

    return (
        <section className={`hero${ready ? " hero--ready" : ""}`} aria-label="Introduction">
            <div className="hero__static">
                <div className="hero__top">
                    <div className="hero__caption">
                        <h1 className="hero__caption-line hero__caption-line--1">{HERO.caption1}</h1>
                        <p className="hero__caption-line hero__caption-line--2">{HERO.caption2}</p>
                    </div>
                </div>

                <div className="hero__center">
                    <div className="hero__portrait">
                        <img src={HERO.portrait} alt="Portrait of Bhavika Rathore" />
                    </div>
                    <div className="hero__marquee" aria-hidden="true">
                        <div className="hero__marquee-track">
                            {/* two identical halves so translateX(-50%) loops seamlessly */}
                            {[0, 1].map((h) => (
                                <div className="hero__marquee-half" key={h}>
                                    {half.map((i) => (
                                        <MarqueeItem key={i} />
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                    <p className="sr-only">{HERO.marqueeText}</p>
                </div>

                <div className="hero__bottom">
                    <div className="hero__lists">
                        {HERO.rows.map((row, r) => (
                            <ul className="hero__row" key={r}>
                                {row.map((tag) => (
                                    <li
                                        className="hero__tag"
                                        key={tag}
                                        style={{ animationDelay: tagDelay() } as CSSProperties}
                                    >
                                        {tag}
                                    </li>
                                ))}
                            </ul>
                        ))}
                        {/* The live hero has two empty, white-outlined boxes under the tags
                            (its "white" rows were set to a single space). Kept for fidelity. */}
                        {[0, 1].map((r) => (
                            <div className="hero__row" key={`blank-${r}`} aria-hidden="true">
                                <div
                                    className="hero__tag hero__tag--blank"
                                    style={{ animationDelay: tagDelay() } as CSSProperties}
                                />
                            </div>
                        ))}
                    </div>

                    <div
                        className={`hero__scroll-hint${scrollHintHidden ? " is-hidden" : ""}`}
                        style={
                            {
                                animationDelay: `${(SEQ.tagsStart + SEQ.tagsStep * tagIndex + SEQ.afterTagsGap).toFixed(2)}s`,
                            } as CSSProperties
                        }
                        aria-hidden="true"
                    >
                        <span className="hero__scroll-label">{HERO.scrollText}</span>
                        <span className="hero__scroll-mouse">
                            <span className="hero__scroll-dot" />
                        </span>
                    </div>
                </div>
            </div>

            <div className="hero__scroll" aria-hidden="true">
                <div className="hero__scroll-wrap">
                    <div className="hero__rows">
                        <div className="hero__tiles hero__tiles--1">
                            <Tile file={t[0]} kind="t1" slot="p1" />
                            <Tile file={tile2 ?? t[1]} kind="t3" slot="l1" />
                            <Tile file={t[2]} kind="t1" slot="p2" />
                        </div>
                        <div className="hero__tiles hero__tiles--2">
                            <Tile file={t[3]} kind="t3" slot="l2" />
                            <Tile file={t[4]} kind="t2" slot="p3" />
                        </div>
                        <div className="hero__tiles hero__tiles--3">
                            <Tile file={t[5]} kind="t1" slot="p4" />
                            <Tile file={t[6]} kind="t3" slot="l3" />
                            <Tile file={t[7]} kind="t1" slot="p5" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
