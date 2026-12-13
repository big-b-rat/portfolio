import { LINKS } from "../data/site"
import { ContactForm, FeedbackForm } from "./ContactForms"
import FollowEyes from "./FollowEyes"
import ParallaxFloating from "./ParallaxFloating"
import { ArrowUpRight, BehanceIcon, FileTextIcon, LinkedInIcon, MailIcon } from "./icons"
import "./ContactGrid.css"

const SOCIALS = [
    { label: "LinkedIn", href: LINKS.linkedin },
    { label: "Behance", href: LINKS.behance },
    { label: "Email", href: LINKS.email },
]

/** Two stacked "photo frames" from the Gallery card, drawn as one SVG. */
function GalleryArt() {
    return (
        <svg className="cg-gallery" viewBox="-12 -12 252 160" aria-hidden="true">
            {/* back frame */}
            <g transform="translate(100.98 0.89)">
                <rect x="-11" y="-10" width="110.5" height="110.5" fill="rgb(252,254,255)" stroke="rgb(184,59,59)" strokeWidth="0.85" />
                <rect width="90.1" height="90.1" fill="rgba(242,145,145,0.6)" />
                <path transform="translate(-3 38)" d="M 31.025 7.756 L 57.893 54.294 L 4.157 54.294 Z" fill="rgb(252,254,255)" />
            </g>
            {/* front frame */}
            <g transform="translate(66.48 21.69)">
                <rect x="-11" y="-11" width="121.55" height="121.55" fill="rgb(252,254,255)" stroke="rgb(184,59,59)" strokeWidth="0.94" />
                <rect width="99.11" height="99.11" fill="rgb(219,219,219)" />
                <clipPath id="cg-gallery-clip">
                    <rect width="99.11" height="99.11" />
                </clipPath>
                <g clipPath="url(#cg-gallery-clip)" fill="rgb(252,254,255)">
                    <path transform="translate(14 13)" d="M 50.023 12.506 L 93.343 87.539 L 6.702 87.539 Z" />
                    <path transform="translate(-3 42)" d="M 34.128 8.532 L 63.683 59.723 L 4.572 59.723 Z" />
                </g>
                <rect x="0.25" y="0.25" width="103.6" height="104.5" fill="none" stroke="rgb(184,59,59)" strokeWidth="0.5" />
            </g>
        </svg>
    )
}

/**
 * Contact board: grid-paper background with four tilted cards that drift with the
 * pointer (Contact Me form, Social Links, Gallery, "Before you leave" feedback form),
 * followed by the footer bar.
 */
export default function ContactGrid() {
    return (
        <section className="cg" id="contact" aria-label="Contact">
            <div className="cg__board b b-all">
                <div className="cg__grid" aria-hidden="true" />
                <div className="cg__inner">
                    <div className="cg__label b b-all">
                        <h2 className="t-h6">Contact</h2>
                    </div>

                    <div className="cg__cards">
                        <ParallaxFloating className="cg-card cg-card--1 b b-all" direction="away" distance={6} smoothing={14}>
                            <h3 className="cg-card__title">Contact Me</h3>
                            <div className="cg-card__sub">
                                <p>Looking to hire, collaborate, or have an interesting problem?</p>
                                <p>
                                    <br />
                                </p>
                                <p>I'd love to hear from you.</p>
                            </div>
                            <ContactForm />
                        </ParallaxFloating>

                        <ParallaxFloating className="cg-card cg-card--2 b b-all" direction="toward" distance={7} smoothing={16}>
                            <h3 className="cg-card__title">Social Links</h3>
                            <div className="cg-card__sub">
                                <p>Pick your preferred platform from the usual suspects.</p>
                            </div>
                            <ul className="cg-socials">
                                {SOCIALS.map((s) => (
                                    <li key={s.label}>
                                        <a
                                            className="cg-social b b-all"
                                            href={s.href}
                                            {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                        >
                                            <span>{s.label}</span>
                                            <ArrowUpRight size={18} />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </ParallaxFloating>

                        <ParallaxFloating className="cg-card cg-card--3 b b-all" direction="away" distance={7} smoothing={16}>
                            <h3 className="cg-card__title">Gallery</h3>
                            <div className="cg-card__sub">
                                <p>Smaller projects, experiments and work that didn't make the case studies.</p>
                            </div>
                            <div className="cg-card__sub">
                                <p>Coming soon...</p>
                            </div>
                            <GalleryArt />
                        </ParallaxFloating>

                        <ParallaxFloating className="cg-card cg-card--4 b b-all" direction="toward" distance={6} smoothing={14}>
                            <h3 className="cg-card__title">Before you leave...</h3>
                            <div className="cg-card__peek">
                                <div className="cg-card__sub cg-card__sub--small">
                                    <p>
                                        Drop a quick honest review?
                                        <br />
                                        Help make this portfolio better.
                                    </p>
                                </div>
                                <div className="cg-eyes">
                                    <svg className="cg-eyes__blob" viewBox="0 0 100 47" preserveAspectRatio="none" aria-hidden="true">
                                        <path
                                            d="M 100 47 C 100 40.828 98.706 34.716 96.194 29.014 C 93.681 23.312 89.998 18.13 85.355 13.766 C 80.712 9.402 75.2 5.94 69.134 3.578 C 63.068 1.216 56.566 0 50 0 C 43.434 0 36.932 1.216 30.866 3.578 C 24.799 5.94 19.287 9.402 14.645 13.766 C 10.002 18.13 6.319 23.312 3.806 29.014 C 1.293 34.716 0 40.828 0 47 L 50 47 Z"
                                            fill="rgb(22,38,90)"
                                        />
                                    </svg>
                                    <div className="cg-eyes__pair">
                                        <FollowEyes />
                                    </div>
                                </div>
                            </div>
                            <FeedbackForm />
                        </ParallaxFloating>
                    </div>
                </div>
            </div>

            <footer className="cg__footer">
                <p className="cg__copy">
                    © 2026 Bhavika Rathore<span className="cg__copy-tail"> · made with figma, framer &amp; persistence</span>
                </p>
                <ul className="cg__links">
                    <li>
                        <a className="cg__link" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                            <LinkedInIcon size={14} />
                        </a>
                    </li>
                    <li>
                        <a className="cg__link" href={LINKS.behance} target="_blank" rel="noopener noreferrer" aria-label="Behance">
                            <BehanceIcon size={14} />
                        </a>
                    </li>
                    <li>
                        <a className="cg__link" href={LINKS.email} aria-label="Email">
                            <MailIcon size={20} />
                        </a>
                    </li>
                    <li>
                        <a className="cg__link cg__link--resume" href={LINKS.resume} target="_blank" rel="noopener noreferrer">
                            <FileTextIcon size={20} />
                            <span>Resume</span>
                        </a>
                    </li>
                </ul>
            </footer>
        </section>
    )
}
