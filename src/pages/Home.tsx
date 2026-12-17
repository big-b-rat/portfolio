import { useState } from "react"
import ContactGrid from "../components/ContactGrid"
import Hero from "../components/Hero"
import Grain from "../components/Grain"
import LeftBar from "../components/LeftBar"
import Loader from "../components/Loader"
import Nav from "../components/Nav"
import PreviewColumn from "../components/PreviewColumn"
import ProjectCard from "../components/ProjectCard"
import { HERO, LINKS, PROJECTS, PROJECTS_HOME, type Project } from "../data/site"
import { usePrefersReducedMotion } from "../lib/hooks"
import "./Home.css"

type HomeProps = {
    /**
     * true  = "/"     : intro loader, hero entrance held back 1750ms, six projects.
     * false = "/home" : no loader, hero enters immediately (what the nav links to).
     */
    withIntro?: boolean
}

export default function Home({ withIntro = false }: HomeProps) {
    const reduced = usePrefersReducedMotion()
    const [activeProject, setActiveProject] = useState<Project | null>(null)
    const showLoader = withIntro && !reduced
    const projects = withIntro ? PROJECTS : PROJECTS_HOME

    return (
        <>
            <Grain variant={withIntro ? "index" : "home"} />
            {showLoader && <Loader />}
            <Nav />
            <main>
                <Hero revealDelay={showLoader ? 1750 : 0} tile2={withIntro ? undefined : HERO.tile2Home} />

                <section className="work b b-t" id="work" aria-label="Work">
                    <div className="work__left">
                        <LeftBar hideGameOnPhones={!withIntro} />
                    </div>

                    <div className="work__main b b-x">
                        <div className="label-box b b-all">
                            <h2 className="t-h6">Work</h2>
                        </div>
                        <div className="work__list">
                            {projects.map((p, i) => (
                                <ProjectCard key={p.id} project={p} position={i + 1} onActiveChange={setActiveProject} />
                            ))}
                            <a className="work__more b b-all t-h4" href={LINKS.behance} target="_blank" rel="noopener noreferrer">
                                View Behance Projects
                            </a>
                        </div>
                    </div>

                    <div className="work__right">
                        <PreviewColumn active={activeProject} projects={projects} />
                    </div>
                </section>
            </main>
            <ContactGrid />
        </>
    )
}
