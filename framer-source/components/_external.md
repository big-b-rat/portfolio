# External / marketplace / built-in components used (source not readable via MCP)

These appear as XML elements with no `componentId` (or with hashed prop IDs) — Framer marketplace or built-in components. Only their usage and props are recorded.

| Component | Where used | Props / values seen |
|---|---|---|
| **BetterGrain** (marketplace grain overlay) | index, home, about pages (inside a fixed full-viewport Stack, zIndex 4) | opacity 0.07 (0.08 on home), quality="High", motion="Subtle", scale="0.65", width 1fr, height 100vh |
| **ParallaxFloating** (marketplace mouse-parallax wrapper) | about (many: wraps line vectors, stamps, photos), home, page-3, Contact Grid (wraps each CardFeedback card) | enabled="true", direction="toward"/"away", distance 5-46, smoothing 13 or 22 |
| **ScrollingArrow** (marketplace) | page-3 only (off-canvas, top 5073px) | color rgb(0,0,0), startHeight=200, thickness=2, headSize=20, scale=1 |
| **LayoutJumpPreventer** (marketplace utility) | FAQs component | direction="vertical" |
| **Counter** (marketplace number counter) | Animation loader, Animation loader 2 | targetValue=100, autoPlay=false, loop=false, counterFont Inter Display 300 200px lh 0.8em ls -0.06em, percentFont Inter 300 48px, textColor rgb(20,39,77) |
| **AnimatedPercentage** (marketplace) | loader component | duration=2, delay=0.4, startOnAppear=true, easingType=easeInOut, stiffness=100, damping=30, prefix="0", suffix="%", textColor rgb(224,224,224), font IBM Plex Mono 400 24px lh 1em ls -0.04em |
| **Video** (Framer built-in) | loader component | srcType=Upload, srcUrl/srcFile = framerusercontent .mp4 (see asset-urls.txt), playing, loop, muted, objectFit=fill, opacity 0.09 |
| **ArrowUpRight** (icon component, likely Lucide/Feather-style) | LinkedIn, behance, email, See More Button | fICyAUQY1 (color) rgb(20,39,77), lKf_CQTz5 (stroke width) 1.5, BKVe8Pgvw 1 |
| **Mail**, **FileText** (same icon family) | Contact Grid bottom bar social links | same hashed props as ArrowUpRight |
| **Linkedin**, **Behance** (icon components, different set) | Contact Grid bottom bar | JW2ySfJQW (color) rgb(22,38,89) |

Note: `Form`, `CardFeedback`, `Board`, `GridLines`, `Socials` etc. in Contact Grid are plain layer names (frames), not components.
