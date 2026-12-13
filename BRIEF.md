# Rebuild brief: Bhavika Rathore portfolio (Framer → code)

**Goal:** a code replica of the live Framer site https://bhavikarathore.framer.website. It should be pixel-close at desktop (1440), tablet (~810) and mobile (390), keep the same interactions and motion, and run with no dependency on Framer's runtime.

Everything needed is in this folder. You should not need Framer access. If the Framer MCP plugin is open, `mcp__framer__getNodeXml` / `readCodeFile` are **read-only** references. Never modify the Framer project.

## What's here

| Path | What it is |
|---|---|
| `framer-source/INDEX.md` | Map of the Framer project: pages → sections → components, with all visible text. **Start here.** |
| `framer-source/pages/*.xml` | Layer trees for each page and breakpoint (Desktop / Tablet / Phone / Iphones), saved verbatim from the Framer MCP |
| `framer-source/components/*.xml` | 24 Framer components, with their variants (`<Name>.<variant>.xml`). `_props.md` lists props and variants; `_external.md` lists marketplace components |
| `framer-source/code/*.tsx` | Verbatim source of the site's code components and overrides: `Rayo02Hero.tsx` (hero), `Passwordle.tsx` (wordle game in the left bar), `Workshop/*`, plus the overrides `Scroll.tsx`, `Line.tsx` and `Examples.tsx` |
| `framer-source/asset-urls.txt` | Every asset URL referenced in the Framer source |
| `framer-source/hero-external/` | Local copies of the 3 CSS and 2 JS files that `Rayo02Hero.tsx` loads at runtime from files.catbox.moe. They are the **Rayo** HTML template's bundle (jQuery, GSAP + ScrollTrigger, Lenis, Swiper) plus its main.js. Reference only, see Build |
| `live-snapshot/text-{index,about,home}.md` | **All visible copy, links, image alts and form fields per page**, in document order, extracted from the live HTML. The Framer XML has almost no text (the MCP returned empty text nodes), so this is the source of truth for copy. Framer SSR also renders every breakpoint variant, so blocks repeat |
| `live-snapshot/html/{index,about,home}.html` | Server-rendered HTML of the live pages. It has exact text, links, and the generated CSS (exact sizes, colours and breakpoints, in the `<style>` blocks) |
| `live-snapshot/js/*.mjs` | The published JS bundles. Use them for compiled marketplace components (BetterGrain, ParallaxFloating, ScrollingArrow, Cursor) and animation timings |
| `live-snapshot/screenshots/scroll/<page>-<desktop\|mobile>/NN-y<scrollY>.png` | **The visual target.** Viewport frames captured while scrolling the live site (1440×900 and 390×844) |
| `live-snapshot/screenshots/*.png` | Single first-viewport and full-height captures. The full-height `index-*` ones are distorted by the vh-based hero, so trust the `scroll/` frames instead |
| `live-snapshot/fonts.txt` | Font family → woff2 file mapping |
| `public/assets/` | All 31 images and 24 font files from the live site, already downloaded (file names = Framer asset ids) |

## Site facts

- **Published pages:** `/`, `/home` and `/about`.
  - `/` and `/home` are near-identical homepages. Per the Framer XML, `/` has the intro loader and a 1750ms hero reveal delay, while `/home` has no loader and a reveal delay of 0, so visitors who click Home get no intro.
  - The nav links to `/home`, so both must exist. Build one Home component with a `withIntro` flag, and diff `text-index.md` against `text-home.md` for any copy differences.
  - `/page` and `/page-3` exist in Framer but return 404 live (unpublished drafts), so skip them.
- **Nav:** Home → `/home`, About → `/about`, Work → `/home#work`, Contact → `/home#contact`, and "Get in Touch" → mailto. Keep these targets.
- **Colours (Framer styles):**
  - Selected `#F15F5F` rgb(241,95,95)
  - Deselected `#F39191` rgb(243,145,145)
  - "Black" (the border red) rgb(184,59,59)
  - White / Card (cream bg) rgb(244,241,237)
  - Text navy rgb(20,39,77)
- **Type:**
  - Nohemi Light / Regular / Bold for headings (custom, in `public/assets`). Medium is referenced but not served, so fall back to Regular.
  - IBM Plex Mono for uppercase labels at 13px.
  - IBM Plex Sans and Inter for body text. Poppins appears on draft pages only.
  - Exact sizes and line heights are in the TextStyles section of `framer-source/INDEX.md`.
- **Global effects:**
  - Film-grain overlay (BetterGrain, opacity 0.07, fixed, full viewport).
  - Intro loader ("Animation loader", black → pink).
  - Custom cursor component.
  - Hero reveal after a 1750ms delay, with a scroll-driven marquee ("…making things click ✦ …") around a centred portrait.
  - Sticky nav, a sticky left bar (tags, resume button, FAQ accordion, wordle), and a sticky right column.
- **Marketplace components:** BetterGrain, ParallaxFloating, ScrollingArrow, Counter, AnimatedPercentage and the icon components. Their props are in `framer-source/components/_external.md`. The loader's "0 %" counter is Counter + AnimatedPercentage.
- **`/about`:**
  1. Nav
  2. A 700px three-column band: intro text with "See my Work" and "View Resume" | an ID-card collage with callout labels, parallax stamps and photos | a column of three photos
  3. Contact Grid
  4. Footer
- **Home `/` order:**
  1. Nav
  2. Rayo02Hero
  3. Three columns: Left Bar | "WORK" + six Project Preview cards + "View Behance Projects" | Frame 865
  4. Contact Grid with four tilted cards: Contact Me form, Social Links, Gallery, "Before you leave" feedback form
  5. Footer
- **External links:**
  - Behance: https://www.behance.net/bhavikarathore
  - LinkedIn: https://www.linkedin.com/in/bhavika-rathore-bh4v1k4/
  - Email: mailto:bhavika.rathore175@gmail.com
  - Resume: a Google Drive link (in `index.html`)
  - Case studies: Figma prototype links (in `index.html`)

## Build

- **Stack:** Vite + React + TypeScript + `framer-motion` (the code components are already React and use Framer Motion, so they port almost directly). Plain CSS or CSS modules, with design tokens as CSS variables. No Tailwind unless it is clearly simpler.
- **Location:** put the app in this folder (`package.json` at `bhavika-portfolio/`). Serve `public/assets` as-is.
- **Porting:**
  - Strip `framer` imports such as `addPropertyControls`, `ControlType` and `RenderTarget`, and turn the controls into typed props using the values set on the instances in the page XML.
  - Rebuild the marketplace components (grain, parallax, scroll arrow) from scratch, using the `.mjs` bundles as a guide to behaviour.
- **Hero (`Rayo02Hero.tsx`):** this is a Framer wrapper that injects the Rayo template's CSS/JS from catbox.moe and drives its markup. Do **not** load the whole template (about 1.2MB) or jQuery.
  - Read `Rayo02Hero.tsx` and `hero-external/kwp13q.js` (the template's main.js) to see exactly which effects the hero uses: entrance reveal, the "making things click" marquee around the portrait, the tag rows, the "Scroll to see" mouse cue, and the eight images.
  - Re-implement only those effects in React with `gsap` + `ScrollTrigger` from npm. Lenis smooth scroll is fine if the live site uses it.
  - Copy only the CSS rules the hero actually needs.
  - Use the prop values set on the hero instance in `pages/index.desktop.xml` and `pages/home.desktop.xml`.
- **Other code components:** port `Passwordle.tsx` (wordle in the left bar) and `Workshop/FollowEyes.tsx` (eyes on the "Before you leave" card). `ImageToASCII`, `CardStack` and the override files are not used on any live page, so skip them.
- **Forms:**
  - Contact Me and "Before you leave" are Framer forms with no backend to copy. Wire them to a single `submitForm()` stub that logs and shows the success state, and leave a `TODO(owner): choose form backend` note. Do not sign up for any service.
  - The live forms carry hidden honeypot inputs (website, company, …). Keep one hidden honeypot field.
- **Copy quirk:** `text-index.md` shows two "06 Shop@Vihaan" cards, which are breakpoint variants. Use the screenshots to see which one shows at each size.
- **Responsive:** match Framer's breakpoints. Read the media queries in the live HTML `<style>` and the Tablet / Phone / Iphones XML.
- **Accessibility basics:** real links and buttons, alt text, `prefers-reduced-motion` turns off the marquee, grain motion and loader.

## Definition of done

1. `npm run dev` and `npm run build` both work with no console errors.
2. For `/`, `/home` and `/about`, each desktop and mobile scroll frame in `live-snapshot/screenshots/scroll/` has a matching capture from the local build at the same scroll position. Differences are fixed or listed. Reuse the capture approach: puppeteer-core with system Chrome, 1440×900 and 390×844, one frame per 80% of the viewport height.
3. All links, accordion items, the wordle game, hover states, the loader, the cursor and the hero animation work.
4. `README.md` covers how to run and deploy (static build), what is stubbed (forms), and any known differences from the live site.
