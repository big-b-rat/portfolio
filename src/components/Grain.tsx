import "./Grain.css"

/**
 * Film-grain overlay (rebuild of the "Better Grain" marketplace component).
 * Quality "High" / motion "Subtle": a 96px texture with 10 stacked frames played at
 * 12fps by stepping background-position. Reduced motion gets a single static frame.
 *
 * Each Framer page tuned its own instance, so the three variants differ slightly:
 *  - "index": opacity 0.07, contrast 2; on phones it is flattened to an even tint
 *  - "home":  opacity 0.08, contrast 1.65 at every size
 *  - "about": opacity 0.07, contrast 2 at every size
 */
export default function Grain({ variant = "index" }: { variant?: "index" | "home" | "about" }) {
    return (
        <div className={`grain grain--${variant}`} aria-hidden="true">
            <div className="grain__inner">
                <div className="grain__texture" />
            </div>
        </div>
    )
}
