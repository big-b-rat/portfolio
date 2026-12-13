import { useEffect, useState } from "react"
import type { Project } from "../data/site"
import { PROJECTS } from "../data/site"
import "./PreviewColumn.css"

/**
 * Right column of the work section. Three empty frames that fill with the hovered
 * project's preview tiles (the Framer component had one variant per project).
 * A project's tiles are only loaded the first time it is hovered, then stay mounted
 * and cross-fade so GIFs/video don't restart on every hover.
 */
export default function PreviewColumn({ active, projects = PROJECTS }: { active: Project | null; projects?: Project[] }) {
    const [seen, setSeen] = useState<ReadonlySet<string>>(new Set())
    const activeId = active?.id
    useEffect(() => {
        if (activeId) setSeen((prev) => (prev.has(activeId) ? prev : new Set(prev).add(activeId)))
    }, [activeId])

    return (
        <aside className="preview" aria-hidden="true">
            <div className="label-box b b-all">
                <span className="t-h6">Preview</span>
            </div>
            {[0, 1, 2].map((slot) => (
                <div className="preview__frame b b-all" key={slot}>
                    {projects.map((p) => {
                        const media = p.preview[slot]
                        if (!media || !(seen.has(p.id) || activeId === p.id)) return null
                        const shown = active?.id === p.id
                        return media.type === "video" ? (
                            <video
                                key={p.id}
                                className="preview__media"
                                data-shown={shown}
                                src={media.src}
                                muted
                                loop
                                autoPlay
                                playsInline
                                preload="auto"
                            />
                        ) : (
                            <img
                                key={p.id}
                                className="preview__media"
                                data-shown={shown}
                                src={media.src}
                                alt=""
                                decoding="async"
                            />
                        )
                    })}
                </div>
            ))}
        </aside>
    )
}
