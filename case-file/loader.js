// THE LOADER. The first thing a reviewer sees, on the desk (index.html) and on the clipboard (file.html on a phone).
// Load it with a plain <script src="loader.js"></script> as the very first thing in <body>: it draws itself before
// anything else on the page, so nothing builds up piece by piece behind it.
//
// Her doodle on a sticky note, a magnifying glass looking it over, a pencil line that draws itself as the pictures
// arrive, and a few lines of nonsense in her handwriting. When everything is in, the note is stamped FOUND and the
// loader fades out.
//
//   CaseLoader.add(promise)       count something the page has to wait for (the line grows as each one settles)
//   CaseLoader.image(url)         fetch and decode a picture, counted; resolves even if it fails
//   CaseLoader.element(img)       wait for an <img> on the page to load and decode, counted
//   CaseLoader.finish()           call once everything has been added: resolves as the loader starts to fade
//   CaseLoader.skip()             take it away at once (used when there is nothing to wait for)
// BLINKING. Her doodle (img/desk/doodle.webp) blinks now and then, on the loader and on the cover of the file.
// blinkDoodle(box): box is an element laid exactly over the doodle picture. Two lids the colour of the sticky note drop over
// the eyes with a lash line on their edge. A blink is about a quarter of a second: the lids fall fast (ease in), rest a moment
// shut, and lift a little slower (ease out). Every two to six seconds, and now and then twice in a row.
window.blinkDoodle = function (box, first = 2200) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !box.animate) return;
  if (!document.getElementById("blinkcss")) { const st = document.createElement("style"); st.id = "blinkcss";
    st.textContent = ".lid { position: absolute; overflow: hidden; border-radius: 50%; pointer-events: none; } .lid b { position: absolute; left: -10%; right: -10%; top: 0; height: 0; background: var(--lidc, #f5e489); border: 0 solid #15110d; border-radius: 0 0 50% 50% / 0 0 70% 70%; }";
    document.head.appendChild(st); }
  // the eye openings, in % of the 460 x 444 picture
  box.insertAdjacentHTML("beforeend", '<i class="lid" style="left:36.6%;top:52.4%;width:14.8%;height:11.4%"><b></b></i><i class="lid" style="left:54.7%;top:49%;width:15%;height:12.4%"><b></b></i>');
  const lids = [...box.querySelectorAll(".lid b")];
  const once = () => { const lw = Math.max(1.2, box.offsetWidth * .013).toFixed(2) + "px";
    return Promise.all(lids.map((b) => b.animate([
      { height: "0%", borderBottomWidth: "0px", easing: "cubic-bezier(.55,0,.9,.4)" },
      { height: "100%", borderBottomWidth: lw, offset: .3 },
      { height: "100%", borderBottomWidth: lw, offset: .46, easing: "cubic-bezier(.15,.6,.35,1)" },
      { height: "0%", borderBottomWidth: "0px" }], { duration: 250 }).finished.catch(() => {}))); };
  const next = (ms) => setTimeout(() => { if (!box.isConnected) return; (document.hidden ? Promise.resolve() : once().then(() => Math.random() < .2 ? new Promise((r) => setTimeout(r, 90)).then(once) : 0))
    .then(() => next(2000 + Math.random() * 4000)); }, ms);
  next(first);
};

(function () {
  // a page can switch it off before this runs (file.html does, when you arrive from the desk's opening animation)
  if (window.CASE_LOADER_OFF) { const ok = () => Promise.resolve(); window.CaseLoader = { add: ok, image: ok, element: ok, finish: ok, skip() {} }; return; }
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const css = `
.ld { position: fixed; inset: 0; z-index: 60; display: grid; place-items: center; background: radial-gradient(ellipse 70% 60% at 50% 46%, #2c1b12 0, #160d09 62%, #0e0806 100%); color: #efe4cf; transition: opacity .55s ease, visibility .55s; font-family: "Albert Sans", system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
.ld.done { opacity: 0; visibility: hidden; pointer-events: none; }
.ld-in { display: grid; justify-items: center; }
.ld-desk { position: relative; width: 220px; height: 196px; }
.ld-note { position: absolute; left: 38px; top: 18px; width: 146px; height: 146px; background: linear-gradient(178deg, #e9d56c 0, #f2e07f 13%, #f5e489 58%, #efdb76 100%); border-bottom-right-radius: 26px 6px; rotate: -3deg;
  box-shadow: 0 .6px 1px rgba(0,0,0,.4), 0 12px 14px -10px rgba(0,0,0,.7), 8px 20px 22px -16px rgba(0,0,0,.6); animation: ld-sway 3.2s ease-in-out infinite; transform-origin: 50% 0; }
.ld-note::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 28px; background: linear-gradient(180deg, rgba(120,95,10,.17), rgba(120,95,10,0)); }
.ld-note img { position: absolute; left: 8%; top: 9%; width: 84%; mix-blend-mode: multiply; opacity: 0; transition: opacity .3s ease; }
.ld-note img.in { opacity: 1; }
.ld-face { position: absolute; left: 8%; top: 9%; width: 84%; aspect-ratio: 460 / 444; }
.ld-mag { position: absolute; left: 0; top: 0; width: 92px; height: 92px; animation: ld-look 4.6s ease-in-out infinite; filter: drop-shadow(3px 6px 5px rgba(0,0,0,.45)); }
.ld-stamp { position: absolute; left: 124px; top: 124px; padding: 3px 10px 1px; border: 3px solid #c2392b; border-radius: 6px; color: #c2392b; font: 800 22px/1 "Albert Sans", system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase;
  background: rgba(245,228,137,.55); opacity: 0; translate: -50% 0; rotate: -14deg; scale: 2.4; pointer-events: none; }
.ld.found .ld-stamp { animation: ld-thump .34s cubic-bezier(.3,1.6,.5,1) forwards; }
.ld.found .ld-mag { animation: ld-away .4s ease-in forwards; }
.ld-line { height: 34px; margin: 18px 0 2px; font-family: "Reenie Beanie", "Comic Sans MS", cursive; font-size: 29px; line-height: 34px; letter-spacing: .01em; white-space: nowrap; opacity: 0; transition: opacity .35s ease; }
.ld.fonts .ld-line { opacity: 1; }
.ld-line span { display: inline-block; animation: ld-in .35s ease both; }
.ld-bar { width: 230px; height: 26px; overflow: visible; }
.ld-bar path { fill: none; stroke-linecap: round; }
.ld-track { stroke: rgba(239,228,207,.16); stroke-width: 2; stroke-dasharray: 2 5; }
.ld-ink { stroke: #efe4cf; stroke-width: 2.2; transition: stroke-dashoffset .35s ease; }
.ld-pencil { transition: transform .35s ease; }
.ld-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@keyframes ld-sway { 0%, 100% { rotate: -3deg; } 50% { rotate: -1deg; } }
@keyframes ld-look { 0% { translate: 104px 30px; } 22% { translate: 40px 58px; } 45% { translate: 92px 96px; } 68% { translate: 30px 22px; } 84% { translate: 70px 4px; } 100% { translate: 104px 30px; } }
@keyframes ld-away { to { translate: 190px 150px; opacity: 0; } }
@keyframes ld-thump { 0% { opacity: 0; scale: 2.4; } 70% { opacity: .92; scale: .94; } 100% { opacity: .9; scale: 1; } }
@keyframes ld-in { from { opacity: 0; translate: 0 6px; } to { opacity: 1; translate: 0 0; } }
@media (prefers-reduced-motion: reduce) { .ld-note, .ld-mag, .ld-line span { animation: none; } .ld-mag { translate: 92px 60px; } .ld.found .ld-stamp { animation: none; opacity: .9; scale: 1; } }
`;
  const style = document.createElement("style"); style.textContent = css; document.head.appendChild(style);
  document.body.insertAdjacentHTML("afterbegin", `
<div class="ld" id="ld" role="status" aria-live="polite">
  <div class="ld-in" aria-hidden="true">
    <div class="ld-desk">
      <div class="ld-note"><img src="img/desk/doodle.webp" alt="" /><div class="ld-face"></div></div>
      <span class="ld-stamp">Found</span>
      <svg class="ld-mag" viewBox="0 0 92 92">
        <defs><radialGradient id="ldglass" cx="38%" cy="34%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".55" /><stop offset=".45" stop-color="#dfeef5" stop-opacity=".16" /><stop offset="1" stop-color="#9fc3d3" stop-opacity=".22" /></radialGradient></defs>
        <path d="M56 56 L84 84" stroke="#3a2416" stroke-width="10" stroke-linecap="round" />
        <path d="M58 58 L66 66" stroke="#b9b2a5" stroke-width="11" stroke-linecap="butt" />
        <circle cx="36" cy="36" r="27" fill="url(#ldglass)" stroke="#c9c2b4" stroke-width="5.5" />
        <circle cx="36" cy="36" r="27" fill="none" stroke="#7b7468" stroke-width="1" />
        <path d="M21 27 A17 17 0 0 1 33 18" stroke="#fff" stroke-opacity=".8" stroke-width="3" fill="none" stroke-linecap="round" />
      </svg>
    </div>
    <p class="ld-line" id="ldline"></p>
    <svg class="ld-bar" viewBox="0 0 230 26">
      <path class="ld-track" d="M6 15 C 46 9, 78 19, 116 14 S 190 9, 224 14" />
      <path class="ld-ink" id="ldink" d="M6 15 C 46 9, 78 19, 116 14 S 190 9, 224 14" />
      <g class="ld-pencil" id="ldpencil"><g transform="rotate(-38)"><rect x="-2.6" y="-22" width="5.2" height="16" rx="1" fill="#f2c230" /><rect x="-2.6" y="-25" width="5.2" height="4" rx="1" fill="#e58a8a" /><path d="M-2.6 -6 L2.6 -6 L0 0 Z" fill="#e7c9a0" /><path d="M-.9 -2.1 L.9 -2.1 L0 0 Z" fill="#211c18" /></g></g>
    </svg>
  </div>
  <span class="ld-sr">Loading Bhavika Rathore's portfolio</span>
</div>`);
  const el = document.getElementById("ld"), line = document.getElementById("ldline"), ink = document.getElementById("ldink"), pencil = document.getElementById("ldpencil");
  const doodle = el.querySelector(".ld-note img");
  blinkDoodle(el.querySelector(".ld-face"), 900);
  const showDoodle = () => doodle.classList.add("in"); if (doodle.complete) showDoodle(); else doodle.onload = doodle.onerror = showDoodle;
  // the handwriting font: show the words once it has arrived (or after a second, in whatever font there is)
  const fontsIn = () => el.classList.add("fonts");
  if (document.fonts && document.fonts.load) Promise.race([document.fonts.load('29px "Reenie Beanie"'), new Promise((r) => setTimeout(r, 1000))]).then(fontsIn, fontsIn); else fontsIn();

  const LINES = ["opening case file BR·27", "dusting for fingerprints", "sharpening the pencils", "un-crumpling the sticky notes", "finding the good pen", "switching on the desk lamp"];
  let li = 0;
  const say = (t) => { line.innerHTML = `<span>${t}…</span>`; };
  say(LINES[0]);
  const ticker = setInterval(() => { li = Math.min(li + 1, LINES.length - 1); say(LINES[li]); if (li === LINES.length - 1) clearInterval(ticker); }, 1250);

  const LEN = ink.getTotalLength();
  ink.style.strokeDasharray = `${LEN} ${LEN}`; ink.style.strokeDashoffset = LEN;
  let total = 0, got = 0, shown = 0;
  const t0 = performance.now();
  const draw = (p) => { shown = Math.max(shown, Math.min(1, p)); ink.style.strokeDashoffset = (LEN * (1 - shown)).toFixed(1); const pt = ink.getPointAtLength(LEN * shown); pencil.setAttribute("transform", `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`); };
  draw(0);
  // the line creeps forward on its own a little, so a slow connection never looks stuck; the real count takes over as it passes
  const creep = setInterval(() => { const t = (performance.now() - t0) / 1000; draw(Math.max(total ? got / total * .94 : 0, .3 * (1 - Math.exp(-t / 2.5)))); }, 200);

  const settle = (p) => { total++; const done = () => { got++; draw(got / total * .94); }; return Promise.resolve(p).then(done, done); };
  const decode = (im) => (im.decode ? im.decode() : Promise.resolve()).catch(() => new Promise((res) => { if (im.complete) res(); else { im.onload = im.onerror = () => res(); } }));
  let finished = false;
  window.CaseLoader = {
    add: settle,
    image(url) { const im = new Image(); im.decoding = "async"; im.src = url; return settle(decode(im)); },
    element(img) { return settle(decode(img)); },
    finish(min = 1300) {
      if (finished) return Promise.resolve(); finished = true;
      const wait = Math.max(0, min - (performance.now() - t0));
      return new Promise((res) => setTimeout(res, wait))
        // two frames, so the page under the loader has been painted before it is shown
        .then(() => new Promise((res) => requestAnimationFrame(() => requestAnimationFrame(res))))
        .then(() => { clearInterval(creep); clearInterval(ticker); draw(1); say("found her"); el.classList.add("found"); return new Promise((res) => setTimeout(res, calm ? 250 : 720)); })
        .then(() => { el.classList.add("done"); setTimeout(() => el.remove(), 700); });
    },
    skip() { finished = true; clearInterval(creep); clearInterval(ticker); el.remove(); },
  };
})();
