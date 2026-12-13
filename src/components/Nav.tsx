import { Link } from "react-router-dom"
import { LINKS, NAV_LINKS } from "../data/site"
import { MailIcon } from "./icons"
import "./Nav.css"

/**
 * Sticky top bar. Desktop (>=1200) shows name, the four page links and "Get in Touch".
 * Tablet/phone (774-1199 and 615-773) drop the page links; iPhones (<=614) also
 * shrink the CTA to a mail icon — the same three variants the Framer component had.
 */
export default function Nav({ contactTo = "/home#contact" }: { contactTo?: string }) {
    return (
        <header className="nav b b-b">
            <div className="nav__name b b-all">
                <span className="t-h1">Bhavika Rathore</span>
            </div>

            <nav className="nav__links" aria-label="Primary">
                {NAV_LINKS.map((l) => (
                    <Link key={l.label} to={l.label === "Contact" ? contactTo : l.to} className="nav__link b b-all t-h4">
                        {l.label}
                    </Link>
                ))}
            </nav>

            <a className="nav__cta b b-all" href={LINKS.email}>
                <span className="nav__cta-label t-h4">Get in Touch</span>
                <MailIcon className="nav__cta-icon" size={37} strokeWidth={1} />
                <span className="sr-only nav__cta-sr">Get in Touch</span>
            </a>
        </header>
    )
}
