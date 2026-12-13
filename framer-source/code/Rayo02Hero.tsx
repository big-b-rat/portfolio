import { addPropertyControls, ControlType } from "framer"
import { useEffect, useState } from "react"

const CSS = [
    "https://files.catbox.moe/pyqsuy.css",
    "https://files.catbox.moe/oi3ho6.css",
    "https://files.catbox.moe/kanktg.css",
    "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&display=swap",
]
const JS = ["https://files.catbox.moe/apylxz.js","https://files.catbox.moe/kwp13q.js"]

// default entrance delay (ms). The "home" instance uses this; set the "homee" instance's
// Entrance Delay control to 0 for no delay.
const DEFAULT_REVEAL_MS = 1750

const DEFAULTS = {
    marquee: "https://picsum.photos/seed/rayohero/800/800",
    img1: "https://picsum.photos/seed/port1/800/1200",
    img2: "https://picsum.photos/seed/land1/1200/800",
    img3: "https://picsum.photos/seed/port2/800/1200",
    img4: "https://picsum.photos/seed/land2/1200/800",
    img5: "https://picsum.photos/seed/port3/1000/1300",
    img6: "https://picsum.photos/seed/port4/800/1200",
    img7: "https://picsum.photos/seed/land3/1200/800",
    img8: "https://picsum.photos/seed/port5/800/1200",
    caption1: "Powering next gen projects.",
    caption2: "No creative limits.",
    row1: ["Innovations", "Creativity"],
    row2: ["Experience", "Competence", "Passion"],
    row3: ["UI/UX"],
    row4: ["Development"],
    scrollText: "Scroll",
}

function esc(s) {
    return String(s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
}

function styleAttr(color, size) {
    let s = ""
    if (color) s += `color:${color};`
    if (size) s += `font-size:${size}px;`
    return s ? ` style="${s}"` : ""
}

// Property-panel Link controls give a plain URL string. When one is set the image is
// wrapped in an <a>; otherwise the markup is unchanged.
function linkWrap(inner, href, newTab) {
    if (!href) return inner
    const target = newTab ? ` target="_blank" rel="noopener noreferrer"` : ""
    return `<a class="rayo-img-link" href="${esc(href)}"${target}>${inner}</a>`
}

const SVG = `<svg class="mxd-pulse" version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="currentColor"><path fill="currentColor" d="M78.4,38.4c0,0-11.8,0-15.8,0c-1.6,0-4.8-0.2-7.1-0.8c-2.3-0.6-4.3-0.8-6.3-2.4c-2-1.2-3.5-3.2-4.7-4.8 c-1.2-1.6-1.6-3.6-2-5.5c-0.3-1.5-0.7-4.3-0.8-5.9c-0.2-4.3,0-17.4,0-17.4C41.8,0.8,41,0,40.2,0s-1.6,0.8-1.6,1.6c0,0,0,13.1,0,17.4 c0,1.6-0.6,4.3-0.8,5.9c-0.3,2-0.8,4-2,5.5c-1.2,2-2.8,3.6-4.7,4.8s-4,1.8-6.3,2.4c-1.9,0.5-4.7,0.6-6.7,0.8c-3.9,0.4-16.6,0-16.6,0 C0.8,38.4,0,39.2,0,40c0,0.8,0.8,1.6,1.6,1.6c0,0,12.2,0,16.6,0c1.6,0,4.8,0.3,6.7,0.8c2.3,0.6,4.3,0.8,6.3,2.4 c1.6,1.2,3.2,2.8,4.3,4.4c1.2,2,2.1,3.9,2.4,6.3c0.2,1.7,0.7,4.7,0.8,6.7c0.2,4,0,16.2,0,16.2c0,0.8,0.8,1.6,1.6,1.6 s1.6-0.8,1.6-1.6c0,0,0-12.3,0-16.2c0-1.6,0.5-5.1,0.8-6.7c0.5-2.3,0.8-4.4,2.4-6.3c1.2-1.6,2.8-3.2,4.3-4.4c2-1.2,3.9-2,6.3-2.4 c1.8-0.3,5.1-0.7,7.1-0.8c3.5-0.2,15.8,0,15.8,0c0.8,0,1.6-0.8,1.6-1.6C80,39.2,79.2,38.4,78.4,38.4z"/></svg>`

// Hardcoded marquee item (edit the text here if needed). Duplicated for a seamless CSS loop.
const MARQUEE_ITEM = `<div class="marquee__item one-line item-regular text"><p class="marquee__text">making things click</p><div class="marquee__image">${SVG}</div></div>`

// entrance sequence: each element appears one-by-one with a slight gap (relative to reveal time)
const SEQ = {
    caption1: 0.15,
    caption2: 0.27,
    image: 0.42,
    text: 0.55,
    tagsStart: 0.70,
    tagsStep: 0.12,
    afterTagsGap: 0.16,
}

function buildHTML(p) {
    const captionSize = p.captionFontSize ? p.captionFontSize : 24
    const captionStyle = styleAttr(p.captionColor, captionSize)
    const mutedStyle = styleAttr(p.captionMutedColor || p.captionColor, captionSize)
    const newTab = p.linksNewTab !== false

    // two identical halves so translateX(-50%) loops seamlessly
    const marqueeHalf = MARQUEE_ITEM.repeat(3)
    const marqueeItems = marqueeHalf + marqueeHalf

    // a scroll thumbnail: <img>, optionally wrapped in its Link control's <a>
    const tile = (src, fallback, href, type) =>
        `<div class="mxd-hero-02-image__inner ${type} anim-uni-in-up">${linkWrap(
            `<img src="${src || fallback}" alt="Hero Image">`,
            href,
            newTab
        )}</div>`

    // build the list rows, giving each tag an incrementing entrance delay
    let tagI = 0
    const makeRow = (items, fallback, white) => {
        const arr = items && items.length ? items : fallback
        const boxes = arr
            .map((t) => {
                const d = (SEQ.tagsStart + SEQ.tagsStep * tagI).toFixed(2)
                tagI++
                return `<div class="rayo-list-box${white ? " rayo-list-box--white" : ""}" style="animation-delay:${d}s">${esc(t)}</div>`
            })
            .join("")
        return `<div class="rayo-lists__row">${boxes}</div>`
    }
    const lists = `<div class="rayo-lists">
                ${makeRow(p.row1, DEFAULTS.row1, false)}
                ${makeRow(p.row2, DEFAULTS.row2, false)}
                ${makeRow(p.row3, DEFAULTS.row3, true)}
                ${makeRow(p.row4, DEFAULTS.row4, true)}
              </div>`

    // scroll indicator enters after the last tag
    const scrollDelay = (SEQ.tagsStart + SEQ.tagsStep * tagI + SEQ.afterTagsGap).toFixed(2)
    const scrollStyleParts = []
    if (p.scrollColor) scrollStyleParts.push(`color:${p.scrollColor}`)
    scrollStyleParts.push(`animation-delay:${scrollDelay}s`)
    const scrollStyle = ` style="${scrollStyleParts.join(";")}"`
    const scrollLabel = p.scrollText === undefined ? DEFAULTS.scrollText : p.scrollText
    const scrollIndicator = p.showScroll === false ? "" : `
                <div class="rayo-scroll-indicator"${scrollStyle}>
                  ${scrollLabel ? `<span class="rayo-scroll-indicator__label">${esc(scrollLabel)}</span>` : ""}
                  <span class="rayo-scroll-indicator__mouse"><span class="rayo-scroll-indicator__dot"></span></span>
                </div>`

    return `      <style>
        /* ===== CRITICAL LAYOUT (baked in as inline CSS so it never depends on the external
           theme stylesheet's load timing/order — e.g. a responsive/mobile canvas frame that
           renders before the injected <link> finishes loading). Without this, every pinned/
           absolute element below falls back to normal document flow: the portrait sticks to
           the top, the marquee ticker stacks as plain paragraphs, and the thumbnails collapse
           into a single column.

           SIZING NOTE: the bundled theme sizes everything in rem and relies on
           html{font-size:62.5%} (1rem = 10px), so these values were hostage to whether the
           external stylesheet had loaded — 1rem fell back to 16px and everything rendered
           ~60% oversized. The px values below are the exact 62.5% equivalents of the original
           rem values (e.g. 7.6rem -> 76px), so the layout is byte-for-byte the intended one
           with or without the theme CSS. ===== */
        .mxd-hero-02 .mxd-pinned-fullscreen { position: relative; }
        .mxd-hero-02 .mxd-pinned-fullscreen__static {
          position: sticky; top: 0; width: 100%; height: 100vh; z-index: 1;
        }
        .mxd-hero-02 .mxd-pinned-fullscreen__scroll {
          width: 100%; position: relative; top: 0;
          display: flex; flex-direction: column; gap: 20vh; z-index: 3;
        }
        .mxd-hero-02 .mxd-pinned-fullscreen__tl-trigger {
          position: absolute; right: 0; bottom: 30vh; width: 1px; height: 1px;
        }
        /* static overlay: top (caption), center (marquee), bottom (lists) are stacked at
           top / vertical-center / bottom of the 100vh pinned area — they must NOT flow. */
        .mxd-hero-02 .hero-02-static__tl-trigger {
          position: absolute; top: 14%; right: 0; width: 1px; height: 1px;
        }
        .mxd-hero-02 .mxd-hero-02-static__top { position: relative; padding-top: 76px; }
        @media only screen and (min-width: 768px) {
          .mxd-hero-02 .mxd-hero-02-static__top { padding-top: 96px; }
        }
        .mxd-hero-02 .hero-02-static__caption { margin-top: 20px; }
        @media only screen and (min-width: 768px) {
          .mxd-hero-02 .hero-02-static__caption { margin-top: 30px; }
        }
        .mxd-hero-02 .mxd-hero-02-static__center {
          position: absolute; left: 0; top: 50%; bottom: auto;
          transform: translateY(-50%); width: 100%;
        }
        .mxd-hero-02 .mxd-hero-02-static__bottom {
          position: absolute; bottom: 30px; left: 0; width: 100%;
        }
        @media only screen and (min-width: 768px) {
          .mxd-hero-02 .mxd-hero-02-static__bottom { bottom: 40px; }
        }
        .mxd-hero-02 .mxd-hero-02-marquee { position: relative; }
        .mxd-hero-02 .mxd-hero-02-marquee__image {
          position: absolute; left: 50%; top: 50%; bottom: auto; right: auto;
          transform: translate(-50%, -50%); z-index: 2; width: 180px;
          max-width: calc(100vw - 58px);
        }
        @media only screen and (min-width: 768px) {
          .mxd-hero-02 .mxd-hero-02-marquee__image { width: 300px; }
        }
        @media only screen and (min-width: 1600px) {
          .mxd-hero-02 .mxd-hero-02-marquee__image { width: 420px; }
        }
        .mxd-hero-02 .mxd-hero-02-marquee__image img { display: block; width: 100%; height: auto; }
        /* marquee ticker: items in a horizontal row, huge accent text + glyph. Without these
           the "making things click" line renders as tiny default paragraphs instead of the
           big scrolling background type. */
        .mxd-hero-02 .marquee { max-width: 100%; overflow: hidden; }
        .mxd-hero-02 .mxd-hero-02-marquee .marquee__item.item-regular {
          display: flex; align-items: center; gap: 30px; margin: 0;
        }
        .mxd-hero-02 .mxd-hero-02-marquee__line .marquee__toleft {
          display: flex; align-items: center; gap: 30px;
        }
        /* line-height 1 cropped the descenders/overshoot of the display face against the
           marquee's overflow:hidden — 1.15 gives the glyphs their full box back. */
        .mxd-hero-02 .mxd-hero-02-marquee .marquee__text {
          font-size: 100px; font-weight: 500; line-height: 1.15; margin: 0; white-space: nowrap;
        }
        @media only screen and (min-width: 768px) {
          .mxd-hero-02 .mxd-hero-02-marquee .marquee__text { font-size: 140px; }
        }
        @media only screen and (min-width: 1600px) {
          .mxd-hero-02 .mxd-hero-02-marquee .marquee__text { font-size: 180px; }
        }
        .mxd-hero-02 .mxd-hero-02-marquee .marquee__image {
          width: 71px; height: 71px; flex-shrink: 0;
        }
        @media only screen and (min-width: 768px) {
          .mxd-hero-02 .mxd-hero-02-marquee .marquee__image { width: 91px; height: 91px; }
        }
        @media only screen and (min-width: 1600px) {
          .mxd-hero-02 .mxd-hero-02-marquee .marquee__image { width: 121px; height: 121px; }
        }
        .mxd-hero-02 .mxd-hero-02-marquee .marquee__image svg { width: 100%; height: 100%; }
        .mxd-hero-02 .mxd-hero-02-scroll__wrap { padding: 0 30px; padding-bottom: 100vh; }
        @media only screen and (min-width: 768px) {
          .mxd-hero-02 .mxd-hero-02-scroll__wrap { padding: 0 60px; padding-bottom: 100vh; }
        }
        @media only screen and (min-width: 1600px) {
          .mxd-hero-02 .mxd-hero-02-scroll__wrap { padding: 0 90px; padding-bottom: 100vh; }
        }
        .mxd-hero-02 .mxd-hero-02-scroll__images {
          display: flex; flex-direction: column; gap: 60px;
        }
        @media only screen and (min-width: 1200px) {
          .mxd-hero-02 .mxd-hero-02-scroll__images { gap: 100px; }
        }
        @media only screen and (min-width: 1600px) {
          .mxd-hero-02 .mxd-hero-02-scroll__images { gap: 140px; }
        }
        .mxd-hero-02 .mxd-hero-02-images__row {
          display: flex; justify-content: center; align-items: flex-end;
          flex-wrap: wrap; gap: 60px;
        }
        @media only screen and (min-width: 768px) {
          .mxd-hero-02 .mxd-hero-02-images__row {
            justify-content: space-between; align-items: flex-end;
          }
        }
        @media only screen and (min-width: 1200px) {
          .mxd-hero-02 .mxd-hero-02-images__row { flex-wrap: nowrap; }
        }
        .mxd-hero-02 .mxd-hero-02-images__row-02,
        .mxd-hero-02 .mxd-hero-02-images__row-03 { align-items: flex-start; }
        .mxd-hero-02 .mxd-hero-02-image__landscape,
        .mxd-hero-02 .mxd-hero-02-image__portrait { position: relative; display: block; }
        .mxd-hero-02 .mxd-hero-02-image__inner { position: relative; overflow: hidden; }
        .mxd-hero-02 .mxd-hero-02-image__inner img {
          width: 100%; height: 100%; object-fit: cover;
        }
        /* image Link control: the <a> must fill the tile so the whole thumbnail is clickable */
        .mxd-hero-02 .rayo-img-link {
          display: block; width: 100%; height: 100%; color: inherit; text-decoration: none;
        }
        .mxd-hero-02 .mxd-hero-02-image__inner.type-01,
        .mxd-hero-02 .mxd-hero-02-image__inner.type-02 { width: 220px; height: 266px; }
        .mxd-hero-02 .mxd-hero-02-image__inner.type-03 { width: 300px; height: 200px; }
        @media only screen and (min-width: 768px) {
          .mxd-hero-02 .mxd-hero-02-image__inner.type-03 { width: 360px; height: 237px; }
        }
        @media only screen and (min-width: 1200px) {
          .mxd-hero-02 .mxd-hero-02-image__inner.type-01 { width: 280px; height: 340px; }
          .mxd-hero-02 .mxd-hero-02-image__inner.type-02 { width: 500px; height: 640px; }
          .mxd-hero-02 .mxd-hero-02-image__inner.type-03 { width: 440px; height: 290px; }
        }
        @media only screen and (min-width: 1600px) {
          .mxd-hero-02 .mxd-hero-02-image__inner.type-01 { width: 400px; height: 480px; }
          .mxd-hero-02 .mxd-hero-02-image__inner.type-02 { width: 760px; height: 940px; }
          .mxd-hero-02 .mxd-hero-02-image__inner.type-03 { width: 620px; height: 420px; }
        }
        .mxd-hero-02 .mxd-hero-02-marquee__image,
        .mxd-hero-02 .mxd-hero-02-marquee__image img,
        .mxd-hero-02 .mxd-hero-02-image__portrait,
        .mxd-hero-02 .mxd-hero-02-image__landscape,
        .mxd-hero-02 .mxd-hero-02-image__inner,
        .mxd-hero-02 .mxd-hero-02-image__inner img,
        .mxd-hero-02 img {
          border-radius: 0 !important;
        }
        /* replace the bundled black drop shadow with a visible, even white glow (no Y offset) */
        .mxd-hero-02 .mxd-hero-02-marquee__image,
        .mxd-hero-02 .mxd-hero-02-image__inner,
        .mxd-hero-02 .mxd-hero-02-image__inner.type-01,
        .mxd-hero-02 .mxd-hero-02-image__inner.type-02,
        .mxd-hero-02 .mxd-hero-02-image__inner.type-03 {
          box-shadow: 0 0 50px 2px rgba(255, 255, 255, 0.5) !important;
          filter: none !important;
        }
        /* scroll image tiles: DESKTOP ONLY (>=1200px, where the row is a single nowrap line).
           Span full screen width so the first tile of each row sits 29px from the left screen edge
           and the last tile sits 29px from the right. Mobile/tablet keep the bundled layout. */
        @media only screen and (min-width: 1200px) {
          .mxd-hero-02 .mxd-hero-02-scroll__wrap { padding-left: 0 !important; padding-right: 0 !important; }
          .mxd-hero-02 .mxd-hero-02-images__row {
            justify-content: space-between;
            padding-left: 29px;
            padding-right: 29px;
            box-sizing: border-box;
          }
        }
        /* ---- shared entrance keyframes ---- */
        @keyframes rayoFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes rayoFadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes rayoMarqueeImgIn {
          from { transform: translate(-50%, -50%) scale(0); }
          to { transform: translate(-50%, -50%) scale(1); }
        }
        @keyframes rayoMarqueeLeft {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        /* ===== ENTRANCE: hidden until the host (React-controlled outer div) gets .rayo-ready.
           Default = hidden. The .rayo-ready rules APPLY the animations fresh. The reveal class lives on
           the React host so an innerHTML re-render can't strip it. ===== */
        .rayo-host .hero-02-static__caption p { opacity: 0; }
        .rayo-host .mxd-hero-02-marquee__image { transform: translate(-50%, -50%) scale(0); }
        .rayo-host .mxd-hero-02-marquee__line { opacity: 0; }
        .rayo-host .rayo-list-box { opacity: 0; }
        .rayo-host .rayo-scroll-indicator { opacity: 0; }

        .rayo-host.rayo-ready .hero-02-static__caption p {
          animation: rayoFadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .rayo-host.rayo-ready .hero-02-static__caption p:nth-child(1) { animation-delay: ${SEQ.caption1}s; }
        .rayo-host.rayo-ready .hero-02-static__caption p:nth-child(2) { animation-delay: ${SEQ.caption2}s; }
        .rayo-host.rayo-ready .mxd-hero-02-marquee__image {
          animation: rayoMarqueeImgIn 2s cubic-bezier(0.16, 1, 0.3, 1) ${SEQ.image}s both;
        }
        .rayo-host.rayo-ready .mxd-hero-02-marquee__line {
          animation: rayoFadeIn 1s ease ${SEQ.text}s both;
        }
        .rayo-host.rayo-ready .rayo-list-box {
          animation: rayoFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        .rayo-host.rayo-ready .rayo-scroll-indicator {
          animation: rayoFadeIn 0.8s ease both;
        }
        .rayo-host.rayo-ready .marquee-left--gsap .marquee__toleft {
          animation: rayoMarqueeLeft 32s linear ${SEQ.text}s infinite;
        }

        /* caption — Nohemi, 29px from the screen edge. Zero BOTH the container inset (grid-container
           padding) and the grid-item's 1.5rem padding, then pad the caption 29. */
        .mxd-hero-02 .mxd-hero-02-static__top .mxd-container,
        .mxd-hero-02 .mxd-hero-02-static__top .mxd-grid-item { padding-left: 0 !important; }
        .mxd-hero-02 .hero-02-static__caption { padding-left: 29px; }
        .mxd-hero-02 .hero-02-static__caption p { font-family: "Nohemi", sans-serif !important; }
        /* the grid column caps the caption at 50% on xl, which wraps line 2. On desktop let the
           caption use the full row width and keep each line unbroken. */
        @media only screen and (min-width: 992px) {
          .mxd-hero-02 .mxd-hero-02-static__top .col-xl-6 { flex: 0 0 100%; max-width: 100%; }
          .mxd-hero-02 .hero-02-static__caption p { white-space: nowrap; }
        }
        /* the bundled CSS parks the marquee track off-screen via "translate" and relies on GSAP;
           neutralize that so our own loop (added on .rayo-ready) drives it. */
        .mxd-hero-02 .marquee-left--gsap { overflow: hidden; }
        .mxd-hero-02 .marquee-left--gsap .marquee__toleft {
          translate: 0 !important;
          transform: translateX(0);
          width: max-content;
          will-change: transform;
        }
        .mxd-hero-02 .marquee-left--gsap .marquee__item,
        .mxd-hero-02 .marquee-left--gsap .marquee__text { opacity: 1 !important; }
        /* marquee text + asterisk colour (leaves the center image upload untouched); Nohemi, keep size */
        .mxd-hero-02 .mxd-hero-02-marquee .marquee__text { color: #F05656 !important; font-family: "Nohemi", sans-serif !important; }
        .mxd-hero-02 .mxd-hero-02-marquee .marquee__image svg,
        .mxd-hero-02 .mxd-hero-02-marquee .marquee__image svg path { fill: #F05656 !important; color: #F05656 !important; }
        /* lists — four rows, right-aligned to the screen edge; rows wrap rather than
           overflow once the tags no longer fit the viewport width */
        .mxd-hero-02 .rayo-lists {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 10px;
          width: 100%;
          padding-right: 29px;
          padding-left: 29px;
          box-sizing: border-box;
        }
        .mxd-hero-02 .rayo-lists__row {
          display: flex;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 14px;
          max-width: 100%;
        }
        .mxd-hero-02 .rayo-list-box {
          border: 0.5px solid #B83B3B;
          padding: 8px 12px;
          font-family: "IBM Plex Mono", monospace;
          font-size: 12px;
          line-height: 1;
          color: #2E4269;
          white-space: nowrap;
        }
        /* rows 3 & 4: white border (rows 1 & 2 keep the #B83B3B border) */
        .mxd-hero-02 .rayo-list-box--white {
          border-color: #ffffff;
        }
        /* scroll indicator — sits at the top edge of the lists frame, horizontally centered in the hero.
           NOTE: do NOT set position on .mxd-hero-02-static__bottom; it is already position:absolute and
           overriding it collapses the static layout. */
        .mxd-hero-02 .rayo-scroll-indicator {
          position: absolute;
          left: 50%;
          top: 0;
          transform: translate(-50%, 0);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.9rem;
          z-index: 30;
          pointer-events: none;
          color: var(--t-bright, #fff);
          transition: opacity 0.4s ease, visibility 0.4s ease;
        }
        /* mobile has no mouse to scroll with, and the pinned area is tight — drop it */
        @media only screen and (max-width: 767px) {
          .mxd-hero-02 .rayo-scroll-indicator { display: none !important; }
        }
        .mxd-hero-02 .rayo-scroll-indicator.is-hidden {
          opacity: 0 !important;
          visibility: hidden;
        }
        .mxd-hero-02 .rayo-scroll-indicator__label {
          font-size: 12px;
          letter-spacing: 0.22em;
          text-transform: uppercase;
          opacity: 0.7;
        }
        .mxd-hero-02 .rayo-scroll-indicator__mouse {
          width: 26px;
          height: 42px;
          border: 2px solid currentColor;
          border-radius: 14px;
          display: flex;
          justify-content: center;
          padding-top: 6px;
          box-sizing: border-box;
          opacity: 0.85;
        }
        .mxd-hero-02 .rayo-scroll-indicator__dot {
          width: 4px;
          height: 8px;
          border-radius: 2px;
          background: currentColor;
          transform-origin: center top;
          animation: rayoScrollDot 1.6s ease-in-out infinite;
        }
        /* dot scales down to 0 as it travels (no fade) */
        @keyframes rayoScrollDot {
          0% { transform: translateY(0) scale(1); }
          100% { transform: translateY(14px) scale(0); }
        }
      </style>
      <div class="mxd-section">
        <div class="mxd-hero-02 mxd-pinned-fullscreen">
          <div class="mxd-pinned-fullscreen__static hero-02-fade-out-scroll loading-wrap">
            <div class="hero-02-static__tl-trigger"></div>
            <!-- static top -->
            <div class="mxd-hero-02-static__top hero-02-static-anim-el">
              <div class="mxd-container fullwidth-container grid-container">
                <div class="container-fluid p-0">
                  <div class="row g-0">
                    <div class="col-12 col-xl-6 mxd-grid-item no-margin">
                      <div class="hero-02-static__caption loading__item">
                        <p class="t-large t-medium t-120 t-bright"${captionStyle}>${esc(p.caption1 || DEFAULTS.caption1)}</p>
                        <p class="t-large t-medium t-120 t-muted"${mutedStyle}>${esc(p.caption2 || DEFAULTS.caption2)}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="mxd-hero-02-static__center">
              <div class="mxd-hero-02-marquee">
                <div class="mxd-hero-02-marquee__image loading__item">
                  ${linkWrap(
                      `<img class="mxd-move" src="${p.marquee || DEFAULTS.marquee}" alt="Hero Image">`,
                      p.marqueeLink,
                      newTab
                  )}
                </div>
                <div class="mxd-hero-02-marquee__line loading__item">
                  <div class="marquee marquee-left--gsap">
                    <div class="marquee__toleft">
                      ${marqueeItems}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div class="mxd-hero-02-static__bottom hero-02-static-anim-el">
              ${lists}${scrollIndicator}
            </div>
          </div>
          <div class="mxd-pinned-fullscreen__scroll">
            <div class="mxd-hero-02-scroll__wrap">
              <div class="mxd-hero-02-scroll__images">
                <div class="mxd-hero-02-images__row mxd-hero-02-images__row-01">
                  <div class="mxd-hero-02-image__portrait portrait-01">
                    ${tile(p.img1, DEFAULTS.img1, p.img1Link, "type-01")}
                  </div>
                  <div class="mxd-hero-02-image__landscape landscape-01">
                    ${tile(p.img2, DEFAULTS.img2, p.img2Link, "type-03")}
                  </div>
                  <div class="mxd-hero-02-image__portrait portrait-02">
                    ${tile(p.img3, DEFAULTS.img3, p.img3Link, "type-01")}
                  </div>
                </div>
                <div class="mxd-hero-02-images__row mxd-hero-02-images__row-02">
                  <div class="mxd-hero-02-image__landscape landscape-02">
                    ${tile(p.img4, DEFAULTS.img4, p.img4Link, "type-03")}
                  </div>
                  <div class="mxd-hero-02-image__portrait portrait-xl portrait-03">
                    ${tile(p.img5, DEFAULTS.img5, p.img5Link, "type-02")}
                  </div>
                </div>
                <div class="mxd-hero-02-images__row mxd-hero-02-images__row-03">
                  <div class="mxd-hero-02-image__portrait portrait-04">
                    ${tile(p.img6, DEFAULTS.img6, p.img6Link, "type-01")}
                  </div>
                  <div class="mxd-hero-02-image__landscape landscape-03">
                    ${tile(p.img7, DEFAULTS.img7, p.img7Link, "type-03")}
                  </div>
                  <div class="mxd-hero-02-image__portrait portrait-05">
                    ${tile(p.img8, DEFAULTS.img8, p.img8Link, "type-01")}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div class="mxd-pinned-fullscreen__tl-trigger"></div>
        </div>
      </div>
`
}

function injectAssets() {
    if (typeof document === "undefined") return
    CSS.forEach((href, i) => {
        const id = "rayo-css-" + i
        if (!document.getElementById(id)) {
            const l = document.createElement("link")
            l.id = id; l.rel = "stylesheet"; l.href = href
            document.head.appendChild(l)
        }
    })
    JS.forEach((src, i) => {
        const id = "rayo-js-" + i
        if (!document.getElementById(id)) {
            const s = document.createElement("script")
            s.id = id; s.src = src; s.defer = true
            document.body.appendChild(s)
        }
    })
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function Rayo02Hero(props) {
    const delayMs = typeof props.revealDelay === "number" ? props.revealDelay : DEFAULT_REVEAL_MS
    const [ready, setReady] = useState(delayMs <= 0)
    useEffect(() => {
        injectAssets()
        if (typeof window === "undefined") return

        // ensure the page loads at the top (prevents the browser restoring a mid-page scroll
        // position before the pinned-scroll script settles)
        try { if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual" } catch (e) {}
        var topTimer = null
        if (!window.location.hash) {
            window.scrollTo(0, 0)
            requestAnimationFrame(() => window.scrollTo(0, 0))
            topTimer = window.setTimeout(() => window.scrollTo(0, 0), 200)
            window.addEventListener("load", () => window.scrollTo(0, 0), { once: true })
        }

        // reveal the hero entrance animations after the per-instance delay (React-state driven)
        var revealTimer = null
        if (delayMs > 0) revealTimer = window.setTimeout(() => setReady(true), delayMs)
        else setReady(true)

        let timer = null
        const hide = () => document.querySelectorAll(".rayo-scroll-indicator").forEach((el) => el.classList.add("is-hidden"))
        const show = () => document.querySelectorAll(".rayo-scroll-indicator").forEach((el) => el.classList.remove("is-hidden"))
        const onScroll = () => {
            if (window.scrollY > 40) {
                // wait 1s after scrolling starts before fading out
                if (timer == null) timer = window.setTimeout(() => { hide(); timer = null }, 1000)
            } else {
                if (timer != null) { clearTimeout(timer); timer = null }
                show()
            }
        }
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => {
            window.removeEventListener("scroll", onScroll)
            if (timer != null) clearTimeout(timer)
            if (topTimer != null) clearTimeout(topTimer)
            if (revealTimer != null) clearTimeout(revealTimer)
        }
    }, [delayMs])
    return (
        <div
            className={ready ? "rayo-host rayo-ready" : "rayo-host"}
            style={{ width: "100%" }}
            dangerouslySetInnerHTML={{ __html: buildHTML(props) }}
        />
    )
}

Rayo02Hero.displayName = "Rayo02Hero"

addPropertyControls(Rayo02Hero, {
    revealDelay: { type: ControlType.Number, title: "Entrance Delay", min: 0, max: 6000, step: 50, unit: "ms", defaultValue: DEFAULT_REVEAL_MS },

    caption1: { type: ControlType.String, title: "Caption Line 1", defaultValue: DEFAULTS.caption1 },
    caption2: { type: ControlType.String, title: "Caption Line 2", defaultValue: DEFAULTS.caption2 },
    captionColor: { type: ControlType.Color, title: "Caption Color", optional: true },
    captionMutedColor: { type: ControlType.Color, title: "Caption Line 2 Color", optional: true },
    captionFontSize: { type: ControlType.Number, title: "Caption Size", min: 0, max: 200, unit: "px", defaultValue: 24 },

    row1: { type: ControlType.Array, title: "List Row 1", control: { type: ControlType.String }, defaultValue: DEFAULTS.row1 },
    row2: { type: ControlType.Array, title: "List Row 2", control: { type: ControlType.String }, defaultValue: DEFAULTS.row2 },
    row3: { type: ControlType.Array, title: "List Row 3 (white)", control: { type: ControlType.String }, defaultValue: DEFAULTS.row3 },
    row4: { type: ControlType.Array, title: "List Row 4 (white)", control: { type: ControlType.String }, defaultValue: DEFAULTS.row4 },

    showScroll: { type: ControlType.Boolean, title: "Scroll Indicator", defaultValue: true, enabledTitle: "Show", disabledTitle: "Hide" },
    scrollText: { type: ControlType.String, title: "Scroll Label", defaultValue: DEFAULTS.scrollText, hidden: (p) => p.showScroll === false },
    scrollColor: { type: ControlType.Color, title: "Scroll Color", optional: true, hidden: (p) => p.showScroll === false },

    linksNewTab: { type: ControlType.Boolean, title: "Links New Tab", defaultValue: true, enabledTitle: "New", disabledTitle: "Same" },

    marquee: { type: ControlType.Image, title: "Marquee Image" },
    marqueeLink: { type: ControlType.Link, title: "Marquee Link" },
    img1: { type: ControlType.Image, title: "Portrait 1" },
    img1Link: { type: ControlType.Link, title: "Portrait 1 Link" },
    img2: { type: ControlType.Image, title: "Landscape 1" },
    img2Link: { type: ControlType.Link, title: "Landscape 1 Link" },
    img3: { type: ControlType.Image, title: "Portrait 2" },
    img3Link: { type: ControlType.Link, title: "Portrait 2 Link" },
    img4: { type: ControlType.Image, title: "Landscape 2" },
    img4Link: { type: ControlType.Link, title: "Landscape 2 Link" },
    img5: { type: ControlType.Image, title: "Portrait 3 (XL)" },
    img5Link: { type: ControlType.Link, title: "Portrait 3 Link" },
    img6: { type: ControlType.Image, title: "Portrait 4" },
    img6Link: { type: ControlType.Link, title: "Portrait 4 Link" },
    img7: { type: ControlType.Image, title: "Landscape 3" },
    img7Link: { type: ControlType.Link, title: "Landscape 3 Link" },
    img8: { type: ControlType.Image, title: "Portrait 5" },
    img8Link: { type: ControlType.Link, title: "Portrait 5 Link" },
})
