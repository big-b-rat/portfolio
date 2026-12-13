import { DETAIL_TAGS, LINKS } from "../data/site"
import Faq from "./Faq"
import Passwordle from "./Passwordle"
import "./LeftBar.css"

/** Left column of the work section: detail tags, resume button, FAQ and the wordle game. */
export default function LeftBar({ hideGameOnPhones = false }: { hideGameOnPhones?: boolean }) {
    return (
        <aside className={`leftbar${hideGameOnPhones ? " leftbar--no-game-phones" : ""}`} aria-label="Details">
            <div className="label-box b b-all">
                <h2 className="t-h6">Details</h2>
            </div>

            <div className="leftbar__tags">
                {DETAIL_TAGS.map((row, i) => (
                    <ul className="leftbar__tag-row" key={i}>
                        {row.map((tag) => (
                            <li className="leftbar__tag b b-all" key={tag.label} style={{ width: tag.width }}>
                                {tag.label}
                            </li>
                        ))}
                    </ul>
                ))}
            </div>

            <a className="leftbar__resume b b-all t-h4" href={LINKS.resume} target="_blank" rel="noopener noreferrer">
                Click to view Resume
            </a>

            <Faq />

            <div className="leftbar__game b b-all">
                <Passwordle />
            </div>
        </aside>
    )
}
