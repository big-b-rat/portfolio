import type { Project } from "../data/site"
import { asset } from "../data/site"
import { track } from "../lib/analytics"
import { ArrowUpRight } from "./icons"
import "./ProjectCard.css"

type ProjectCardProps = {
    project: Project
    /** 1-based place in the Work list; the first card also sends its own analytics event. */
    position: number
    /** Called with the project while the card is hovered/focused, and null when it is left. */
    onActiveChange?: (project: Project | null) => void
}

const CtaArrow = () => (
    <span className="pcard__arrow">
        <ArrowUpRight size={23} />
    </span>
)

/** One case-study card: numbered cover, title + call to action, description. The whole card is a link. */
export default function ProjectCard({ project, position, onActiveChange }: ProjectCardProps) {
    const { cover } = project
    const onOpen = () => {
        track("open_case_study", { project_name: project.title, position })
        if (position === 1) track("open_first_case_study", { project_name: project.title })
    }
    return (
        <a
            className="pcard"
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onOpen}
            onAuxClick={(e) => e.button === 1 && onOpen()}
            onMouseEnter={() => onActiveChange?.(project)}
            onMouseLeave={() => onActiveChange?.(null)}
            onFocus={() => onActiveChange?.(project)}
            onBlur={() => onActiveChange?.(null)}
        >
            <div
                className="pcard__cover b b-all"
                style={{ backgroundColor: cover.background, ...(cover.border ? { ["--bc" as string]: cover.border } : {}) }}
            >
                <img
                    className={`pcard__img pcard__img--${cover.anchor}`}
                    src={cover.src}
                    alt=""
                    style={{ objectFit: cover.fit }}
                    loading="lazy"
                    decoding="async"
                />
                {cover.overlay && (
                    <>
                        <span className="pcard__glow" />
                        <span className="pcard__mark">
                            <img src={asset("1cbkqXSmJkBV2fiSuagofZisIxY.png")} alt="" loading="lazy" decoding="async" />
                        </span>
                    </>
                )}
                <span className="pcard__number b b-all">{project.number}</span>
            </div>

            <div className="pcard__bar b b-x">
                <div className="pcard__title-cell b b-r">
                    <h3 className="pcard__title">
                        {project.titleMobile ? (
                            <>
                                <span className="pcard__only-wide">{project.title}</span>
                                <span className="pcard__only-phone">{project.titleMobile}</span>
                            </>
                        ) : (
                            project.title
                        )}
                    </h3>
                </div>
                <div className={`pcard__cta${project.ctaMobile ? " pcard__only-wide" : ""}`}>
                    <span className="t-h4">{project.cta}</span>
                    {project.ctaArrow && <CtaArrow />}
                </div>
                {project.ctaMobile && (
                    <div className="pcard__cta pcard__only-phone">
                        <span className="t-h4">{project.ctaMobile.label}</span>
                        {project.ctaMobile.arrow && <CtaArrow />}
                    </div>
                )}
            </div>

            <div className="pcard__desc b b-all">
                <p>{project.description}</p>
            </div>
        </a>
    )
}
