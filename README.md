# Bhavika Rathore — portfolio

A standalone code version of the Framer site at https://bhavikarathore.framer.website.
Vite + React + TypeScript, with `framer-motion` for the springs. No Framer runtime.

Three pages:

| Route | What it is |
|---|---|
| `/` | Homepage with the intro loader; the hero entrance waits 1750ms for it |
| `/home` | Same homepage without the loader (this is what the nav links to) |
| `/about` | Intro text, the ID-card collage and a photo column |

## Run it

Needs Node 20 or newer.

```bash
npm install
```

```bash
npm run dev
```

Dev server on http://localhost:5173.

```bash
npm run build
```

Type-checks, builds to `dist/` and copies `index.html` to `dist/home/`, `dist/about/` and `dist/404.html`.

```bash
npm run preview
```

Serves the built `dist/` on http://localhost:4173.

## Deploy

**Live:** https://big-b-rat.github.io/portfolio/ (GitHub Pages, served from the `gh-pages` branch).

To publish changes: `npm run deploy`. It builds with `BASE_PATH=/portfolio/` and force-pushes `dist/` to `gh-pages`, and Pages updates about a minute later. Pushing to `main` does **not** redeploy.

`dist/` is a plain static site. Upload it to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, S3, …) with build command `npm run build` and output directory `dist`.

- `/home` and `/about` exist as real files, so deep links work without rewrite rules. `404.html` covers hosts that fall back to it.
- The base path comes from the `BASE_PATH` env var (default `/`). Assets, CSS `url()`s and the router `basename` all follow it, so another host or sub-path only needs a different `BASE_PATH` at build time.

## What is stubbed

**Forms.** "Contact Me" and "Before you leave…" both call `submitForm()` in `src/lib/submitForm.ts`. It logs the payload, waits 700ms and resolves, so the button runs through loading → success. Nothing is sent anywhere.

- `TODO(owner): choose form backend` — replace the body of `submitForm()` with a real request (Formspree, Basin, Netlify Forms, your own endpoint) and throw on failure so the button shows its error state.
- One hidden honeypot field (`website`) is kept; submissions that fill it are dropped silently.
- The success and error labels ("Thank you", "Something went wrong") are Framer's defaults. The live ones could not be captured without sending a real submission.

Other owner notes in the code (search for `TODO(owner)`):

- `src/styles/fonts.css` — the Framer site asks for Nohemi at weight 500 (hero caption and marquee) but never served a Medium file, so it only rendered correctly on machines with the font installed. Here it uses a local Nohemi Medium when present and the Regular file otherwise. Add a `Nohemi-Medium.woff2` to fix it for everyone.
- `src/data/site.ts` — the Shop@Vihaan card still links to the Stylforge prototype, as on the live site.
- `src/data/site.ts` — `/home` is an older copy of the homepage (see below).
- `index.html` — the meta description is copied verbatim: "so, this is is my work".

## Project layout

```
src/
  data/site.ts          copy, links, projects, hero content
  pages/                Home (/, /home), About
  components/           Nav, Hero, Loader, LeftBar, Faq, Passwordle (wordle), ProjectCard,
                        PreviewColumn, ContactGrid, ContactForms, FollowEyes,
                        ParallaxFloating, Grain, Cursor
  lib/submitForm.ts     form stub
  styles/               tokens, fonts, shared classes
public/assets/          images, fonts, video (Framer asset ids as file names)
scripts/                capture / compare / smoke test (below)
framer-source/          read-only export of the Framer project (reference)
live-snapshot/          captures of the live site (reference + visual target)
BRIEF.md                the original rebuild brief
```

`framer-source/hero-external/` (the paid Rayo template bundle) and `live-snapshot/js/` (Framer's runtime bundles) are third-party code. They stay on the machine the rebuild was done on and are git-ignored.

Design tokens (colours, fonts, the hairline border width) are CSS variables at the top of `src/styles/global.css`.

## Checking it against the live site

```bash
npm run build && npm run capture && npm run compare
```

`capture` screenshots the built site with system Chrome at 1440×900 and 390×844, at the same scroll positions as the reference frames in `live-snapshot/screenshots/scroll/`. `compare` writes reference | local | diff sheets and `report.md` to `scripts/out/compare/`.

```bash
npm run build && npm run smoke
```

`smoke` drives the built site and checks the loader, hero, FAQ, wordle, hover previews, cursor, form stub, navigation and reduced-motion behaviour.

Only one `vite preview` can run per project, so stop `npm run preview` before running these.

### Last results

- All six captures have exactly the same page height as live (`/` 7565px desktop, 9199px mobile; `/home` 7013 / 8512; `/about` 1334 / 2787).
- Pixels differing per frame: 1.5–2.4% on average per page, worst frame 5.7%. Almost all of that is content that moves on its own and cannot be captured in the same phase: the hero marquee, the bobbing portrait and the animated grain. The "Made in Framer" badge accounts for the rest.
- `smoke`: 19 of 19 checks pass. No console errors, page errors or failed requests on any page, in dev or in the production build.
- Tablet (810px), phone (700px) and 1250px were spot-checked side by side against live; there are no reference frames for those widths.

## Known differences from the live site

Deliberate:

- **Hero.** The Framer hero loaded the paid Rayo template (jQuery, GSAP, Lenis, Swiper, ~1.2MB). On the live site that template's script throws on load, so none of its GSAP or Lenis effects ever ran; what visitors saw was the CSS pin, marquee and entrance sequence. That is what is rebuilt here, in plain CSS, and `gsap` is not a dependency. The template's unused scroll effects (fade-out while pinned, tiles fading up, velocity-driven marquee, smooth scrolling) are not included.
- **Marquee loop** is seamless. The live one jumps 15px each cycle.
- **Preview column.** A project's three preview tiles load the first time its card is hovered and stay loaded.
- **Contact form.** The mail field is a real `type="email"` required field.
- **Wordle.** Also accepts input from on-screen keyboards that do not report key names.
- **No "Made in Framer" badge.**

Carried over from the live site as-is (easy to change, flagged in case they are not intended):

- The nav has no Home / About / Work / Contact links below 1200px wide, so phones and tablets cannot reach `/about` from the nav.
- `/home` differs from `/`: five projects (no VLE Playbook), a different second hero tile, a slightly stronger grain, and no wordle on phones.
- Two empty white-outlined boxes sit under the hero tags.
- The left bar sticks at the very top, so its "DETAILS" label hides behind the nav while scrolling the project list.
- The wordle shows no win or lose message.
- The page scrollbar is hidden.

Approximate:

- Timing of the cursor arrow ↔ hand swap and the FAQ open/close spring.
- Contact cards are rotated, so their contents can sit 1–3px off the live positions; the Gallery illustration is redrawn as one SVG.
- Contact card widths between 615px and 1199px are proportional fits to two measured widths (700px and 810px).
- Reduced motion: the loader, marquee, bobbing, grain animation, parallax and blinking are switched off. The live site did not do this.

## Assets

`public/assets/` holds the files captured from the live site plus 18 added during the rebuild from the same CDN: 16 hover-preview images, one short preview video (Taco Bell) and the grain texture. IBM Plex Mono, IBM Plex Sans, Poppins, Funnel Sans and Vujahday Script come from `@fontsource` packages and are bundled at build time; nothing is loaded from a third-party host at runtime.
