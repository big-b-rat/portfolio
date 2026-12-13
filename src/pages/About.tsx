import type { CSSProperties, ReactNode } from "react"
import { Link } from "react-router-dom"
import ContactGrid from "../components/ContactGrid"
import Grain from "../components/Grain"
import Nav from "../components/Nav"
import ParallaxFloating from "../components/ParallaxFloating"
import { ArrowUpRight } from "../components/icons"
import { LINKS, asset } from "../data/site"
import "./About.css"

type Parallax = { direction: "toward" | "away"; distance: number }

/** Absolutely positioned, pointer-parallaxed box on the 694x700 collage canvas. */
function Float({
    box,
    parallax,
    className,
    children,
}: {
    box: [left: number, top: number, width: number, height: number]
    parallax: Parallax
    className?: string
    children?: ReactNode
}) {
    const style: CSSProperties = { left: box[0], top: box[1], width: box[2], height: box[3] }
    return (
        <ParallaxFloating className={`collage__float${className ? ` ${className}` : ""}`} style={style} smoothing={22} {...parallax}>
            {children}
        </ParallaxFloating>
    )
}

/** Connector lines between the ID card and its callouts: [box, line (local coords), parallax]. */
const LINES: { id: string; box: [number, number, number, number]; line: [number, number, number, number]; parallax: Parallax }[] = [
    { id: "photo", box: [178, 86, 3, 177], line: [1.5, 10, 1.5, 177], parallax: { direction: "toward", distance: 24 } },
    { id: "idcard", box: [340, 93, 3, 130], line: [1.5, 0, 1.5, 130], parallax: { direction: "away", distance: 14 } },
    { id: "stamp", box: [521, 112, 52, 121], line: [1, 118.3, 40.3, 3.7], parallax: { direction: "toward", distance: 14 } },
    { id: "status", box: [534, 296, 118, 4], line: [3.9, 2, 110.2, 2], parallax: { direction: "away", distance: 14 } },
    { id: "wild", box: [514, 431, 121, 4], line: [0, 2, 121, 2], parallax: { direction: "toward", distance: 14 } },
    { id: "figure", box: [520, 431, 57, 133], line: [9.9, 3, 43.2, 122.5], parallax: { direction: "away", distance: 24 } },
    { id: "signing", box: [390, 445, 2, 113], line: [0.5, 1.6, 0.5, 108], parallax: { direction: "away", distance: 14 } },
    { id: "toolkit", box: [69, 441, 74, 103], line: [72.1, 1.5, 28.2, 86.1], parallax: { direction: "away", distance: 14 } },
    { id: "hey", box: [56, 364, 126, 5], line: [0, 2.5, 126, 2.5], parallax: { direction: "toward", distance: 14 } },
]

/** Callout labels around the card. */
const STAMPS: { id: string; box: [number, number, number, number]; text: ReactNode; parallax: Parallax }[] = [
    { id: "stamp", box: [530, 91, 107, 30], text: "leaving my stamp", parallax: { direction: "toward", distance: 14 } },
    { id: "idcard", box: [310, 83, 62, 30], text: "ID CARD", parallax: { direction: "away", distance: 14 } },
    { id: "hey", box: [24, 350, 72, 30], text: "hey there!", parallax: { direction: "toward", distance: 14 } },
    { id: "wild", box: [594, 417, 69, 30], text: "in the wild", parallax: { direction: "toward", distance: 14 } },
    {
        id: "status",
        box: [596, 284, 86, 24],
        text: (
            <>
                status: <span className="collage__active">active</span>
            </>
        ),
        parallax: { direction: "away", distance: 14 },
    },
    { id: "signing", box: [350, 535, 80, 30], text: "signing on", parallax: { direction: "away", distance: 16 } },
    { id: "toolkit", box: [24, 523, 114, 30], text: "operational toolkit", parallax: { direction: "away", distance: 14 } },
]

const TOOLS = [
    { file: "4rvZfpmOakUmg84BD4Dx1FGPABY.png", size: 24 },
    { file: "88yHrSuq2Ii0edLCjdqXzDLiUo.png", size: 25 },
    { file: "cu4MfUe9qRDMpZkhNA7m7eIhaM.png", size: 25 },
    { file: "rxfc4YPiLQAlJNW9fb9tIw5cks.png", size: 25 },
    { file: "uINYiZIOIfZ0saiNNru5KxuoJac.png", size: 25 },
]

/** The ID-card collage: a fixed 694x700 canvas that is scaled down on phones. */
function Collage() {
    return (
        <div className="collage" role="img" aria-label="ID card for Bhavika Rathore, Product Designer. Favourite activity: collecting useful details. Education: Bachelor of Design, Interaction Design.">
            <div className="collage__canvas" aria-hidden="true">
                {LINES.map((l, i) => (
                    <Float key={i} box={l.box} parallax={l.parallax} className={`collage__line collage__line--${l.id}`}>
                        <svg width="100%" height="100%" viewBox={`0 0 ${l.box[2]} ${l.box[3]}`} preserveAspectRatio="none">
                            <line x1={l.line[0]} y1={l.line[1]} x2={l.line[2]} y2={l.line[3]} stroke="#16265A" strokeWidth="1" />
                        </svg>
                    </Float>
                ))}

                {/* the card */}
                <Float box={[135, 221, 430, 230]} parallax={{ direction: "away", distance: 5 }} className="idcard">
                    <div className="idcard__outline" />
                    <div className="idcard__red" />
                    <div className="idcard__panel idcard__panel--info" />
                    <div className="idcard__panel idcard__panel--name" />
                    <div className="idcard__panel idcard__panel--photo">
                        <img src={asset("37aJqiN9u0D5RfDgqQi6yEmdeEg.png")} alt="" />
                    </div>
                    <img className="idcard__portrait" src={asset("QSkAPVKx4pgHNqFCWoNdDSck.png")} alt="" />
                    <div className="idcard__panel idcard__panel--tools-head" />
                    <div className="idcard__panel idcard__panel--tools" />
                    <div className="idcard__panel idcard__panel--sign">
                        <p className="idcard__mono idcard__sign-caption">Cardholder's Signature</p>
                    </div>

                    <p className="idcard__mono idcard__tools-label">Top Tools</p>
                    <div className="idcard__tools">
                        {TOOLS.map((t) => (
                            <img key={t.file} src={asset(t.file)} alt="" style={{ width: t.size, height: t.size }} />
                        ))}
                    </div>

                    <p className="idcard__name">Bhavika Rathore</p>
                    <p className="idcard__mono idcard__label" style={{ top: 32.8 }}>
                        Making things (that) click
                    </p>
                    <p className="idcard__mono idcard__label idcard__label--tight" style={{ top: 59.8 }}>
                        Role :
                    </p>
                    <p className="idcard__mono idcard__value" style={{ top: 72.8 }}>
                        Product Designer
                    </p>
                    <p className="idcard__mono idcard__label idcard__label--tight" style={{ top: 93.8 }}>
                        Favourite activity :
                    </p>
                    <p className="idcard__mono idcard__value" style={{ top: 104.8 }}>
                        Collecting useful details
                    </p>
                    <p className="idcard__mono idcard__label idcard__label--tight" style={{ top: 125.8 }}>
                        Education :
                    </p>
                    <p className="idcard__mono idcard__value" style={{ top: 138.6 }}>
                        Bachelor of Design,
                        <br />
                        Interaction Design
                    </p>

                    <p className="idcard__signature" style={{ left: 187, top: 180.1 }}>
                        Bhavika
                    </p>
                    <p className="idcard__signature" style={{ left: 253, top: 175.1 }}>
                        Rathore
                    </p>
                    <div className="idcard__sign-line" />

                    <img className="idcard__seal" src={asset("dYV2gCWsL1v4w4Vj09BCVrb8.png")} alt="" />
                    <img className="idcard__figure" src={asset("oo4lH8d71cIsnLCOJKPI54x9M0.png")} alt="" />
                </Float>

                {/* red full-length photo, bottom right */}
                <Float box={[520, 526, 78, 134]} parallax={{ direction: "away", distance: 24 }} className="collage__photo collage__photo--figure">
                    <img src={asset("YF7oa9fZDt7VOaUG5Zl3ViSw.png")} alt="" />
                </Float>

                {STAMPS.map((s, i) => (
                    <Float key={i} box={s.box} parallax={s.parallax} className={`collage__stamp collage__stamp--${s.id}`}>
                        <span>{s.text}</span>
                    </Float>
                ))}

                {/* red portrait, top left */}
                <Float box={[138, 40, 75, 89]} parallax={{ direction: "toward", distance: 24 }} className="collage__photo collage__photo--portrait">
                    <img src={asset("3SSqy2WkGfXOrYieJ5tAqon1bMM.png")} alt="" />
                </Float>
            </div>
        </div>
    )
}

const SIDE_PHOTOS = [
    { file: "rFH8LbxtYkfmo9WZXWaPDsKNjCs.png", alt: "Three people in conversation on a sofa at a panel discussion", navy: true },
    { file: "fUjJ1JllAQlNfeRWb2TjQYgKR0.png", alt: "Working at a desk with a laptop and monitor", navy: false },
    { file: "F6RRGOdlf6q76pGz6eMnFXXQEU.png", alt: "Standing in front of the Suave project presentation boards", navy: false },
]

export default function About() {
    return (
        <>
            <Grain variant="about" />
            <Nav contactTo="/about#contact" />
            <main className="about">
                <section className="about__intro b b-r" aria-label="About Bhavika">
                    <div className="about__text">
                        <h1 className="about__p">Hey, I'm Bhavika.</h1>
                        <div className="about__merge">
                            <p className="about__p">I'm a Product Designer interested in the interplay between people and systems.</p>{" "}
                            <p className="about__p">
                                I like pulling things apart to understand how they work and the ways people work around them.
                            </p>
                        </div>
                        <p className="about__p">
                            Outside of design, I enjoy falling down rabbit holes, collecting tabs and notes the way some people collect
                            souvenirs, and finding ways to make everyday things work better.
                        </p>
                    </div>
                    <div className="about__actions">
                        <Link className="about__btn about__btn--primary b b-all t-h4" to="/home#work">
                            See my Work
                        </Link>
                        <a className="about__btn b b-all t-h4" href={LINKS.resume} target="_blank" rel="noopener noreferrer">
                            View Resume
                            <ArrowUpRight size={22} />
                        </a>
                    </div>
                </section>

                <div className="about__center">
                    <Collage />
                </div>

                <aside className="about__photos" aria-label="Photos">
                    {SIDE_PHOTOS.map((p) => (
                        <div className={`about__photo b b-all${p.navy ? " about__photo--navy" : ""}`} key={p.file}>
                            <img src={asset(p.file)} alt={p.alt} loading="lazy" decoding="async" />
                        </div>
                    ))}
                </aside>
            </main>
            <ContactGrid />
        </>
    )
}
