/* Siren prototype v4b (v3's flow, v4's look). Screens come from the approved keyframes (frames.js); this file adds the moves between them. */
(() => {
'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const OUT = 'cubic-bezier(.22,1,.36,1)', BACK = 'cubic-bezier(.34,1.56,.64,1)', IO = 'cubic-bezier(.65,0,.35,1)';
const phone = $('#phone'), scaler = $('#scaler'), stage = $('#screens');
const K = () => phone.clientHeight / 844;
const fit = () => scaler.style.transform = `scale(${K()})`;
addEventListener('resize', fit); fit();
const anim = (el, kf, o = {}) => el ? el.animate(kf, { fill: 'both', easing: OUT, ...o, duration: RM ? 1 : (o.duration || 400), delay: RM ? 0 : (o.delay || 0) }) : { finished: Promise.resolve() };
const wait = ms => new Promise(r => setTimeout(r, RM ? 0 : ms));
const rect = el => { const a = el.getBoundingClientRect(), b = scaler.getBoundingClientRect(), k = K(); return { x: (a.left - b.left) / k, y: (a.top - b.top) / k, w: a.width / k, h: a.height / k }; };
const lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
let cur = null, name = '', origin = {}, timers = [], paused = false, busy = false;
let reopen = false, fast = false, leg = 0, fresh = false, off = false, lead = 0, arj = '', pref = { sf: 1, walk: 1 };
const every = (ms, fn) => { const id = setInterval(() => { if (!paused) fn(); }, ms); timers.push(() => clearInterval(id)); };
const later = (ms, fn) => { const id = setTimeout(fn, RM ? 0 : ms); timers.push(() => clearTimeout(id)); };
const btn = (root, label) => $$('button', root).find(b => b.getAttribute('aria-label') === label || b.textContent.trim().startsWith(label));
const tap = (root, label, fn) => { const b = btn(root, label); if (b) b.addEventListener('click', e => { e.stopPropagation(); fn(b, e); }); return b; };
const chars = root => $$('img', root).filter(i => /(siren_|blob_|\/b[wjts]_)/.test(i.getAttribute('src')));
const setBubble = (root, t) => { const p = $('[data-k=bubble] p', root); if (!p || p.textContent === t) return; p.textContent = t; anim(p.parentElement, [{ transform: 'scale(.92)' }, { transform: 'scale(1)' }], { duration: 300, easing: BACK }); };

/* ---------- the shared system of motion: characters pop, surfaces slide, type rises, pictures drop ---------- */
function intro(root, d0 = 120) {
  $$('[data-k=sheet]', root).forEach(s => anim(s, [{ transform: 'translateY(70px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, delay: d0 - 100 }));
  chars(root).forEach((c, i) => { const r = c.style.transform || ''; anim(c, [{ transform: r + ' scale(.2)', opacity: 0 }, { transform: r + ' scale(1)', opacity: +c.style.opacity || 1 }], { duration: 520, delay: d0 + i * 80, easing: BACK }); });
  $$('[data-k=bubble]', root).forEach((b, i) => anim(b, [{ transform: 'scale(.4)', opacity: 0, transformOrigin: '0 60%' }, { transform: 'scale(1)', opacity: 1, transformOrigin: '0 60%' }], { duration: 420, delay: d0 + 260 + i * 80, easing: BACK }));
  $$('[data-k=big]', root).forEach((b, i) => anim(b, [{ transform: 'translateY(40px) scale(.9)', opacity: 0, transformOrigin: '0 100%' }, { transform: 'none', opacity: 1, transformOrigin: '0 100%' }], { duration: 560, delay: d0 + 120 + i * 60 }));
  $$('[data-k=pol]', root).forEach((p, i) => { const r = p.style.transform; anim(p, [{ transform: `translateY(-60px) rotate(${i % 2 ? 18 : -18}deg) scale(.8)`, opacity: 0 }, { transform: r, opacity: 1 }], { duration: 560, delay: d0 + 320 + i * 120, easing: BACK }); });
  $$('[data-k=port]', root).forEach(p => anim(p, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 520, delay: d0 + 380, easing: BACK }));
}
/* ---------- moving between screens ---------- */
async function go(to, how = 'fade', from) {
  if (busy || !FR[to] && to !== 'launch') return; busy = true;
  timers.forEach(f => f()); timers = []; paused = false;
  if (to === 'launch') { busy = false; return launch(); }
  const prev = cur, next = document.createElement('div'); next.className = 'sc'; next.innerHTML = FR[to];
  const root = next.firstElementChild; next.style.background = root.style.background;
  if (how !== 'down' && name && name !== to) origin[to] = name; name = to; cur = next; lead = how === 'blobs' ? 1300 : 0;
  let done;
  if (how === 'blobs') {
    /* the blob characters cover the screen, then settle into the next screen's header */
    stage.insertBefore(next, prev);
    const r = from ? rect(from) : { x: 195, y: 760, w: 0, h: 0 }, c = `${r.x + r.w / 2}px ${r.y + r.h / 2}px`;
    const ov = document.createElement('div'); ov.className = 'sc'; ov.style.cssText = 'z-index:5;background:#D4E86A';
    ov.innerHTML = [['blob_0', 150, 62, 150], ['blob_3', 262, 20, 170], ['blob_2', 20, 92, 120]].map(([n, x, y, z]) => `<img src="assets/${n}.svg" alt="" style="position:absolute;left:${x}px;top:${y}px;width:${z}px;height:${z}px">`).join('');
    stage.appendChild(ov); const bl = [...ov.children], T = ['translate(-30px,290px) scale(2.5)', 'translate(-40px,90px) scale(1.5)', 'translate(20px,520px) scale(1.9)'];
    done = (async () => {
      bl.forEach((b, i) => anim(b, [{ transform: T[i].replace(/scale\(.*\)/, 'scale(0)') }, { transform: T[i] }], { duration: 520, delay: 120 + i * 90, easing: BACK }));
      await anim(ov, [{ clipPath: `circle(0px at ${c})` }, { clipPath: `circle(1000px at ${c})` }], { duration: 520, easing: IO }).finished;
      prev.style.visibility = 'hidden'; await wait(560);
      bl.forEach((b, i) => anim(b, [{ transform: T[i] }, { transform: 'none' }], { duration: 640, easing: IO }));
      await anim(ov, [{ clipPath: 'inset(0px 0px 0px 0px)' }, { clipPath: 'inset(0px 0px 694px 0px)' }], { duration: 640, easing: IO }).finished;
      ov.remove();
    })();
  }
  else if (how === 'shrinkto') { stage.insertBefore(next, prev); const t = from(next); done = anim(prev, [{ clipPath: `circle(150% at ${t.x}px ${t.y}px)` }, { clipPath: `circle(0px at ${t.x}px ${t.y}px)` }], { duration: 700, easing: IO }).finished; }
  else {
    stage.appendChild(next);
    const r = from && from.getBoundingClientRect ? rect(from) : null;
    if (how === 'grow' && r) done = anim(next, [{ clipPath: `inset(${r.y}px ${390 - r.x - r.w}px ${844 - r.y - r.h}px ${r.x}px round 26px)`, opacity: .6 }, { clipPath: 'inset(0px 0px 0px 0px round 0px)', opacity: 1 }], { duration: 560 }).finished;
    else if (how === 'circle' && r) done = anim(next, [{ clipPath: `circle(0px at ${r.x + r.w / 2}px ${r.y + r.h / 2}px)` }, { clipPath: `circle(1000px at ${r.x + r.w / 2}px ${r.y + r.h / 2}px)` }], { duration: 650, easing: IO }).finished;
    else if (how === 'drop') done = anim(next, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], { duration: 520, easing: IO }).finished;
    else if (how === 'up') done = anim(next, [{ transform: 'translateY(100%)' }, { transform: 'none' }], { duration: 520 }).finished;
    else if (how === 'down') { stage.insertBefore(next, prev); done = anim(prev, [{ transform: 'none' }, { transform: 'translateY(100%)' }], { duration: 420, easing: IO }).finished; }
    else done = anim(next, [{ opacity: 0, transform: 'translateY(14px)' }, { opacity: 1, transform: 'none' }], { duration: 300 }).finished;
  }
  intro(root, (how === 'fade' ? 60 : 200) + lead);
  try { (W[to] || (() => {}))(root); } catch (e) { console.error(to, e); }
  await done; prev && prev.remove(); busy = false;
}
const back = () => go(origin[name] || 'home', 'down');
const plan = (how, from) => { reopen = true; go('search', how, from); };

/* ---------- a swipeable row of cards ---------- */
function carousel(root, step, n, onChange) {
  const tr = $('[data-k=track]', root); let i = 0, sx = null, dx = 0;
  const snap = (j, quick) => { i = clamp(j, 0, n - 1); tr.style.transition = quick ? 'none' : `transform .5s ${OUT}`; tr.style.transform = `translateX(${-i * step}px)`; onChange(i); };
  tr.addEventListener('pointerdown', e => { sx = e.clientX; dx = 0; tr.setPointerCapture(e.pointerId); tr.style.transition = 'none'; });
  tr.addEventListener('pointermove', e => { if (sx == null) return; dx = (e.clientX - sx) / K(); tr.style.transform = `translateX(${-i * step + dx}px)`; });
  const up = () => { if (sx == null) return; sx = null; snap(i + (dx < -40 ? 1 : dx > 40 ? -1 : 0)); };
  tr.addEventListener('pointerup', up); tr.addEventListener('pointercancel', up);
  [...tr.children].forEach((c, j) => c.addEventListener('click', () => { if (Math.abs(dx) < 6 && j !== i) snap(j); }));
  root.tabIndex = -1; root.addEventListener('keydown', e => { if (e.key === 'ArrowRight') snap(i + 1); if (e.key === 'ArrowLeft') snap(i - 1); });
  snap(0, true); return { snap, get i() { return i; } };
}
const count = (el, a, b, ms, fmt) => { const t0 = performance.now(); let acc = 0, lastT = t0; const f = n => { if (!el.isConnected) return; if (!paused) acc += n - lastT; lastT = n; const t = clamp(acc / ms); el.firstChild.textContent = fmt(Math.round(lerp(a, b, t))); if (t < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
function controls(root, alt) {
  tap(root, 'End trip', () => go('home')); tap(root, 'Other way', () => alt ? go(alt, 'up') : plan()); tap(root, "Something's off", () => alt ? go(alt, 'up') : go('wrong', 'drop')); tap(root, 'Talk to Siren', () => go('talk', 'up'));
  tap(root, 'Pause', b => { paused = !paused; b.setAttribute('aria-label', 'Pause'); b.setAttribute('aria-pressed', paused); $('path', b).setAttribute('d', paused ? 'M8 5l11 7-11 7z' : 'M8 5v14M16 5v14'); b.style.background = paused ? '#D4E86A' : '#25252C'; b.style.color = paused ? '#141416' : '#F5F4EF'; });
}

/* ---------- what each screen does ---------- */
const W = {
  home(root) {
    tap(root, 'Where to?', b => go('search', 'grow', b)); tap(root, 'See ways', () => plan());
    tap(root, 'Not today', b => { const c = b.closest('div[style*="border-radius:24px"]'); anim(c, [{ height: c.offsetHeight + 'px', opacity: 1, marginTop: '12px' }, { height: '0px', opacity: 0, marginTop: '0px', padding: '0 14px' }], { duration: 420 }); c.style.overflow = 'hidden'; });
    const ex = tap(root, 'Open the city map', b => go('city', 'grow', b.parentElement)); ex.parentElement.firstElementChild.addEventListener('click', () => go('city', 'grow', ex.parentElement));
    $$('button', root).filter(b => b.getAttribute('aria-label') === 'Talk to Siren').forEach(b => b.addEventListener('click', () => go('talk', 'up')));
    tap(root, 'Explore', () => go('city')); tap(root, 'Hotel Ajanta', () => go('city')); tap(root, "Mohan's Chai", () => go('city'));
    $$('button[aria-pressed]', root).forEach(b => b.addEventListener('click', e => { e.stopPropagation(); const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.style.background = on ? '#F5F4EF' : '#1B1B20'; b.style.color = on ? '#141416' : '#F5F4EF'; }));
    const orb = $('img[src*=siren_smile]', root); orb.style.animation = 'bob 3.2s ease-in-out infinite';
  },
  city(root) {
    tap(root, 'Close the map', () => go('home', 'down')); tap(root, 'See ways', () => plan()); tap(root, 'What the map shows', () => go('levels', 'up'));
    $$('button', root).filter(b => /Mandir|Chai/.test(b.textContent)).forEach(b => b.addEventListener('click', () => plan()));
    const ruler = $$('div', root).find(d => d.children.length > 30), mark = ruler.lastElementChild, chip = $('p', root.children[1]);
    const dot = document.createElement('div'); dot.style.cssText = 'position:absolute;width:26px;height:26px;margin:-13px 0 0 -13px;border-radius:13px;background:#D64FD8;border:4px solid #F5F4EF;box-sizing:border-box;opacity:0;pointer-events:none'; root.insertBefore(dot, root.children[1]);
    const ring = document.createElement('div'); ring.style.cssText = 'position:absolute;left:328px;top:182px;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:35px;border:3px dashed #F5A14A;box-sizing:border-box;opacity:0;pointer-events:none;animation:halo 1.4s ease-in-out infinite'; root.insertBefore(ring, root.children[1]);
    const set = t => { mark.style.left = t * 100 + '%'; const p = clamp(t / .5), q = 1 - p, x = q * q * 129 + 2 * q * p * 261 + p * p * 322, y = q * q * 370 + 2 * q * p * 363 + p * p * 227;
      dot.style.left = x + 'px'; dot.style.top = y + 'px'; dot.style.opacity = t < .47 ? 1 : 0; ring.style.opacity = t > .56 ? 1 : 0;
      const h = Math.round(lerp(22 * 60, 28 * 60 + 2, p)), hh = Math.floor(h / 60) % 24, mm = String(h % 60).padStart(2, '0');
      chip.textContent = t < .47 ? `Last night, ${hh % 12 || 12}:${mm} ${hh >= 12 ? 'pm' : 'am'}` : t > .56 ? 'Tonight: likely to move again' : 'Now, 7:43'; };
    ruler.style.cursor = 'ew-resize'; ruler.style.touchAction = 'none'; ruler.setAttribute('role', 'slider'); ruler.setAttribute('aria-label', 'Time'); ruler.tabIndex = 0;
    let t = .5, drag = false; const at = e => { const r = ruler.getBoundingClientRect(); t = clamp((e.clientX - r.left) / r.width); set(t); };
    ruler.addEventListener('pointerdown', e => { drag = true; ruler.setPointerCapture(e.pointerId); at(e); }); ruler.addEventListener('pointermove', e => drag && at(e)); ruler.addEventListener('pointerup', () => drag = false);
    ruler.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') set(t = clamp(t - .05)); if (e.key === 'ArrowRight') set(t = clamp(t + .05)); });
    later(900, () => { const a = performance.now(); const f = n => { const u = clamp((n - a) / 1600); if (!drag && root.isConnected) { set(lerp(.5, .08, Math.sin(u * Math.PI))); if (u < 1) requestAnimationFrame(f); else set(t = .5); } }; if (!RM) requestAnimationFrame(f); });
  },
  levels(root) {
    tap(root, 'Close', back);
    const T = { Current: 'I mapped it after it last moved.', Updating: 'I am redrawing it. That takes 15–20 min.', Disputed: 'Reports from people do not match my chart.', Outdated: 'It moved after I mapped it.' };
    $$('button[aria-expanded]', root).forEach(b => b.addEventListener('click', () => { const open = b.getAttribute('aria-expanded') === 'true', row = b.parentElement; let p = $('p', row);
      if (open) { p && p.remove(); } else { p = document.createElement('p'); p.textContent = T[b.textContent.trim()]; p.style.cssText = 'font-weight:500;font-size:15px;line-height:20px;margin:6px 0 0 34px;color:#B3B2BA'; row.appendChild(p); anim(p, [{ opacity: 0, transform: 'translateY(-6px)' }, { opacity: 1, transform: 'none' }], { duration: 260 }); }
      b.setAttribute('aria-expanded', !open); $('svg:last-child path', b).setAttribute('d', open ? 'M12 5v14M5 12h14' : 'M5 12h14'); }));
  },
  talk(root) {
    tap(root, 'Close', back);
    const halo = $$('div', root).filter(d => /rgba\(255,211,107/.test(d.style.background)); halo.forEach((h, i) => h.style.animation = `halo ${1.6 + i * .4}s ease-in-out infinite`);
    const line = $$('p', root).find(p => /how far/.test(p.textContent)), say = (txt, then) => { line.textContent = ''; let i = 0; every(45, () => { if (i < txt.length) line.textContent = txt.slice(0, ++i); else if (then) { const f = then; then = null; later(500, f); } }); };
    say('how far is the temple now', null);
    const dest = { 'Any waves today?': 'city', 'Where did my temple go?': 'city', 'Take me to the hotel': 'home' };
    Object.keys(dest).forEach(k => tap(root, k, () => say(k.toLowerCase(), () => go(dest[k]))));
    tap(root, 'Type instead', () => say('typing is not part of this prototype', null)); tap(root, 'Show Siren the street', () => say('the camera is not part of this prototype', null)); tap(root, 'Stop listening', back);
  },
  /* 03 + 04: every match at once; the one you tap opens in place with the ways there. The map stays in view. */
  search(root) {
    const sheet = $('[data-k=sheet]', root), m1 = $('[data-k=map]', root), m2 = $('[data-k=map2]', root), rows = $$('[data-k=row]', root), typed = $('[data-k=typed]', root), re = reopen; reopen = false;
    const det = r => $('[data-k=detail]', r), heads = rows.map(r => $('[data-k=head]', r)), h0 = rows.map(r => r.offsetHeight), base = rows[2].offsetTop + rows[2].offsetHeight + 24; let open = -1;
    rows.forEach(r => r.style.boxSizing = 'border-box'); m1.style.transition = m2.style.transition = 'opacity .5s'; m2.style.top = '-6px';
    const field = $('[data-k=field]', root), ways = $$('[data-k=way]', root), other = $('[data-k=other]', root), otxt = $('[data-k=otxt]', root), mins = $('[data-k=mins]', rows[0]);
    const setFast = (f, quiet) => { fast = f; pref.sf = f ? 3 : 1; mins.textContent = f ? '38–60' : '44–52'; otxt.textContent = f ? 'Metro · 44–52 min' : 'Bus 412 · 38–60 min';
      ways.forEach((w, i) => { const on = i === (f ? 1 : 0); w.style.display = on ? 'flex' : 'none'; if (on && !quiet) { anim(w, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 320 }); $$('div[style*="height:14px"]', w).forEach((x, n) => anim(x, [{ transform: 'scaleX(0)', transformOrigin: '0 50%' }, { transform: 'scaleX(1)', transformOrigin: '0 50%' }], { duration: 400, delay: 120 + n * 80 })); } });
      if (!quiet) setBubble(root, f ? "Bus can be quicker. Its stop isn't confirmed." : 'Metro is the sure one.'); };
    const show = (i, quick) => { if (open === i) i = -1; open = i; let need = base;
      rows.forEach((r, j) => { const d = det(r), on = j === i, hide = i === 0 && j !== 0, dh = on ? d.firstElementChild.offsetHeight : 0, t = quick ? 'none' : `height .5s ${OUT}, opacity .3s, margin .5s ${OUT}, background .3s, border-color .3s`;
        d.style.transition = r.style.transition = t; d.style.height = dh + 'px'; r.style.height = (hide ? 0 : h0[j] + dh) + 'px'; r.style.opacity = hide ? 0 : 1; r.style.marginTop = hide ? '0px' : '8px'; r.style.pointerEvents = hide ? 'none' : ''; hide ? r.setAttribute('inert', '') : r.removeAttribute('inert');
        r.style.background = on && j === 0 ? 'transparent' : '#25252C'; r.style.borderColor = on && j === 0 ? 'transparent' : j === 0 ? '#D4E86A' : '#2E2E37'; heads[j].setAttribute('aria-expanded', on);
        need += hide ? -(h0[j] + 8) : dh; });
      field.style.transition = quick ? 'none' : `height .45s ${OUT}, margin .45s ${OUT}, opacity .25s`; field.style.height = i === 0 ? '0px' : '44px'; field.style.marginTop = i === 0 ? '0px' : '10px'; field.style.opacity = i === 0 ? 0 : 1; if (i === 0) need -= 54;
      sheet.style.transition = quick ? 'none' : `top .5s ${OUT}`; sheet.style.top = (i === 0 ? Math.min(404, Math.max(96, 844 - need)) : Math.min(292, Math.max(96, 844 - need))) + 'px';
      m1.style.opacity = i === 0 ? 0 : 1; m2.style.opacity = i === 0 ? 1 : 0;
      if (i === 0) { setFast(fast, quick); if (quick) setBubble(root, fast ? "Bus can be quicker. Its stop isn't confirmed." : 'Metro is the sure one.'); }
      else setBubble(root, i < 0 ? 'Three match. One is saved.' : 'Same name. Not the one you saved.'); };
    heads.forEach((h, i) => h.addEventListener('click', () => show(i)));
    tap(root, 'Back', () => open >= 0 ? show(open) : go('home', 'down'));
    other.addEventListener('click', () => setFast(!fast));
    tap(root, 'What matters to you', () => go('prefs', 'up'));
    tap(root, 'See steps', b => { if (fast) { setFast(false, true); setBubble(root, 'Bus steps are not in this prototype. Here is the metro.'); later(1300, () => go('steps', 'blobs', b)); } else go('steps', 'blobs', b); });
    if (re) { typed.textContent = 'Gau'; show(0, true); }
    else { 'Gau'.split('').forEach((c, i) => later(350 + i * 170, () => typed.textContent += c)); rows.forEach((r, i) => anim(r, [{ transform: 'translateY(30px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, delay: 880 + i * 90, fill: 'backwards' })); }
  },
  /* "preferences can be a button somewhere": the filter button beside the dial opens this */
  prefs(root) {
    const done = () => plan('down'); tap(root, 'Close', done); tap(root, 'Show ways', done);
    $$('[role=switch]', root).forEach(b => b.addEventListener('click', () => { const on = b.getAttribute('aria-checked') !== 'true', k = b.firstElementChild; b.setAttribute('aria-checked', on); b.style.transition = 'background .25s'; k.style.transition = `left .3s ${OUT}, background .25s`; b.style.background = on ? '#D4E86A' : '#30303A'; k.style.left = on ? '23px' : '3px'; k.style.background = on ? '#141416' : '#B3B2BA'; }));
    const WORD = { sf: ['Sure only', 'Sure first', 'Even', 'Fast first', 'Fast only'], walk: ['Least', 'A little', 'Some', 'More', 'A lot'] };
    $$('div[style*="height:44px"]', root).filter(d => d.children.length === 4).forEach((tr, n) => { const key = n ? 'walk' : 'sf', fill = tr.children[1], dots = [...tr.children[2].children], thumb = tr.children[3], lab = tr.nextElementSibling;
      const set = (v, quick) => { v = clamp(v, 0, 4); pref[key] = v; if (!n) fast = v >= 3; const pc = 9 + v * 20.5 + '%'; thumb.style.transition = fill.style.transition = quick ? 'none' : `all .35s ${OUT}`; thumb.style.left = `calc(${pc} - 22px)`; fill.style.width = `calc(${pc} + 8px)`; lab.textContent = WORD[key][v]; dots.forEach((d, i) => { d.style.background = i <= v ? '#141416' : '#86858F'; d.style.opacity = i <= v ? .5 : 1; }); thumb.setAttribute('aria-valuenow', v); thumb.setAttribute('aria-valuetext', WORD[key][v]); };
      thumb.setAttribute('role', 'slider'); thumb.setAttribute('aria-label', n ? 'Walking' : 'Sure or fast'); thumb.setAttribute('aria-valuemin', 0); thumb.setAttribute('aria-valuemax', 4); thumb.tabIndex = 0; tr.style.touchAction = 'none'; tr.style.cursor = 'pointer';
      let drag = false; const at = e => { const r = tr.getBoundingClientRect(); set(Math.round(clamp((e.clientX - r.left) / r.width) * 4)); };
      tr.addEventListener('pointerdown', e => { drag = true; tr.setPointerCapture(e.pointerId); at(e); }); tr.addEventListener('pointermove', e => drag && at(e)); tr.addEventListener('pointerup', () => drag = false);
      thumb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') set(pref[key] + 1); if (e.key === 'ArrowLeft') set(pref[key] - 1); }); set(pref[key], true); });
  },
  /* 04 Steps and GO: the trip draws itself one step at a time, and GO lands last */
  steps(root) {
    tap(root, 'Back', () => plan('down'));
    const d = 240 + lead, h1 = $('h1', root), list = $$('div', root).find(x => x.style.flexDirection === 'column' && x.children.length === 5), rows = [...list.children], goB = btn(root, 'Go'), end = d + 420 + rows.length * 280;
    anim(h1, [{ transform: 'translateY(20px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 460, delay: d });
    [...h1.nextElementSibling.children].forEach((c, i) => anim(c, [{ transform: 'scale(.6)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 360, delay: d + 140 + i * 70, easing: BACK }));
    rows.forEach((r, i) => { const t = d + 420 + i * 280, col = r.children[0];
      anim(col.children[0], [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 380, delay: t, easing: BACK });
      col.children[1] && anim(col.children[1], [{ transform: 'scaleY(0)', transformOrigin: '50% 0' }, { transform: 'scaleY(1)', transformOrigin: '50% 0' }], { duration: 260, delay: t + 180, easing: IO });
      [...r.children].slice(1).forEach(el => anim(el, [{ transform: 'translateX(18px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, delay: t + 70 })); });
    anim(goB.previousElementSibling, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: end });
    anim(goB, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 520, delay: end + 80, easing: BACK });
    goB.addEventListener('click', () => { leg = 0; fresh = true; off = false; go('nav', 'circle', goB); });
  },
  /* 05 On the way: one screen for the whole trip. Half a map and a countdown first, then the map opens and follows. */
  nav(root) {
    controls(root);
    const tmp = document.createElement('div'); tmp.innerHTML = FR.steps; const SR = [...$$('div', tmp).find(x => x.style.flexDirection === 'column' && x.children.length === 5).children].map(r => ({ dot: r.children[0].children[0], t: $('p', r.children[1]).textContent }));
    const sheet = $('[data-k=sheet]', root), maps = [root.children[0], root.children[0].cloneNode()], inset = $$('div', root).find(x => x.style.borderRadius === '66px'), pic = $('img', inset),
      head = sheet.children[1], verb = head.firstElementChild.children[0], title = head.firstElementChild.children[1], sub = head.firstElementChild.children[2], big = head.lastElementChild,
      orb = $('img[alt^="Siren, showing"]', root), nextB = $$('button', sheet)[0], nBadge = nextB.children[0], nText = $$('p', nextB)[1], eta = $$('p', root.children[2]);
    maps[1].style.opacity = 0; maps[1].alt = ''; maps[0].after(maps[1]); maps.forEach(m => m.style.transition = 'opacity .6s'); let live = 0, shown = 'nav.png';
    const L = [
      { v: 'Walk to', t: 'Blue M sign', s: 'End of Main Bazaar', n: 400, u: 'm', ms: 7000, m: ['nav.png', 'left:0;top:0;width:390px;height:844px', 'Map of your walk to Paharganj metro'], ph: ['ar_msign.svg', 'Blue M sign on a pole'], a: 1, b: 11 },
      { v: 'Get off at', t: 'Rajiv Chowk', s: 'Blue Line', n: 4, u: 'stops', ms: 6000, m: ['d_ways.png', 'left:-28px;top:0;width:446px;height:480px', 'Map of the metro way'], a: 12.5, b: 40 },
      { v: 'Follow', t: 'Yellow signs', s: 'Change at Rajiv Chowk', n: 4, u: 'min', ms: 3600, ph: ['ar_signs.svg', 'Yellow signs with arrows'], a: 41.7, b: 48.5 },
      { v: 'Get off at', t: 'Temple Quarter', s: 'Yellow Line', n: 3, u: 'stops', ms: 4800, a: 50, b: 73.5 },
      { v: 'Walk past', t: 'Bell gate', s: 'Look for the yellow spire', txt: '8–16', u: 'min', ms: 4800, m: ['arrive.png', 'left:0;top:0;width:390px;height:520px', 'Map of the last walk in Temple Quarter'], ph: ['ar_gate.svg', 'The bell gate'], a: 75, b: 93 }];
    let i = leg, p = 0, run = false, seen = null;
    if (off) { eta[0].textContent = 'Offline, not checked'; eta[1].style.color = '#B3B2BA'; }
    const draw = () => { const l = L[i]; orb.style.left = `calc(${lerp(l.a, l.b, p)}% - 16px)`; maps[live].style.transform = `scale(1.1) translate(${lerp(8, -8, p)}px,${lerp(-10, 10, p)}px)`;
      const v = l.txt || (l.u === 'm' ? Math.round(lerp(l.n, 0, p) / 10) * 10 : Math.ceil(l.n * (1 - p) - 1e-9)); if (v === seen) return; const first = seen === null; seen = v;
      big.innerHTML = `${v} <span style="font-size:20px">${l.u === 'stops' && v === 1 ? 'stop' : l.u}</span>`;
      if (l.u !== 'm' && !first) anim(big, [{ transform: 'translateY(-22px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 360 });
      if (l.u === 'stops' && v === 1) { sub.textContent = 'Next stop is yours'; sub.style.color = '#D4E86A'; anim(head, [{ translate: '0 0' }, { translate: '-5px 0' }, { translate: '5px 0' }, { translate: '-4px 0' }, { translate: '0 0' }], { duration: 420, iterations: 2, easing: 'linear' }); } };
    const set = (k, quick) => { i = leg = k; p = 0; seen = null; const l = L[k]; verb.textContent = l.v; title.textContent = l.t; sub.textContent = l.s; sub.style.color = '';
      if (k < 4) { nBadge.style.background = SR[k + 1].dot.style.background; nBadge.style.color = SR[k + 1].dot.style.color; nBadge.innerHTML = SR[k + 1].dot.innerHTML; nText.textContent = SR[k + 1].t; }
      else { nBadge.style.background = '#D64FD8'; nBadge.innerHTML = '<i style="width:10px;height:10px;border-radius:5px;background:#F5F4EF"></i>'; nText.textContent = 'Gauri Shankar Mandir'; }
      let m; for (let j = k; j >= 0 && !m; j--) m = L[j].m;
      if (m[0] !== shown) { shown = m[0]; maps[live].style.opacity = 0; live = 1 - live; const im = maps[live]; im.src = 'assets/' + m[0]; im.alt = m[2]; im.style.cssText = `display:block;position:absolute;${m[1]};opacity:1;transition:opacity .6s`; maps[1 - live].alt = ''; }
      if (l.ph) { pic.src = 'assets/' + l.ph[0]; pic.alt = l.ph[1]; anim(inset, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 460, delay: quick ? 0 : 200, easing: BACK }); } else anim(inset, [{ transform: 'scale(1)' }, { transform: 'scale(0)' }], { duration: 260, easing: IO }); inset.setAttribute('aria-hidden', !l.ph);
      if (!quick) [verb, title, sub, nextB].forEach((e, j) => anim(e, [{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 360, delay: j * 45 }));
      draw(); };
    const step = () => { if (i >= 4) { run = false; go('arrive'); } else set(i + 1); };
    set(i, true);
    every(100, () => { if (!run) return; p = clamp(p + 100 / L[i].ms); draw(); if (p >= 1) { run = false; later(600, () => { run = true; step(); }); } });
    nextB.addEventListener('click', () => { if (run) step(); });
    if (fresh && i === 0) { fresh = false;
      const sc = document.createElement('div'); sc.style.cssText = 'position:absolute;left:0;right:0;top:330px;bottom:0;z-index:3;background:#1B1B20;border-top:1px solid #2E2E37;border-radius:28px 28px 0 0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px';
      sc.innerHTML = `<div role="img" aria-label="Starting in 3" style="width:196px;height:196px;border-radius:50%;background:conic-gradient(#D4E86A 0 0%,#30303A 0 100%);display:grid;place-items:center"><div style="width:164px;height:164px;border-radius:50%;background:#1B1B20;display:grid;place-items:center;font:900 92px/1 Gabarito,sans-serif;color:#F5F4EF">3</div></div><p style="margin:0;font:700 17px/22px Inter,sans-serif;color:#F5F4EF">First, walk to the Blue M sign</p>`;
      inset.style.visibility = 'hidden'; root.appendChild(sc); const ring = sc.firstElementChild, num = ring.firstElementChild, t0 = performance.now(), D = RM ? 1 : 1900;
      anim(maps[0], [{ transform: 'translateY(-90px) scale(1.3)' }, { transform: 'translateY(-90px) scale(1.3)', offset: .68 }, { transform: 'scale(1.1) translate(8px,-10px)' }], { duration: D + 900, easing: IO, fill: 'none' });
      const f = n => { if (!sc.isConnected) return; const t = clamp((n - t0) / D), c = 3 - Math.min(2, Math.floor(t * 3)); ring.style.background = `conic-gradient(#D4E86A 0 ${t * 100}%,#30303A ${t * 100}% 100%)`;
        if (+num.textContent !== c) { num.textContent = c; anim(num, [{ transform: 'scale(1.5)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 300, easing: BACK }); }
        if (t < 1) requestAnimationFrame(f); else anim(sc, [{ transform: 'none' }, { transform: 'translateY(105%)' }], { duration: 520, easing: IO }).finished.then(() => { sc.remove(); run = true; }), later(200, () => { inset.style.visibility = ''; anim(inset, [{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 460, easing: BACK }); }); };
      requestAnimationFrame(f);
    } else run = true;
  },
  arrive(root) { tap(root, "Yes, I'm here", b => go('done', 'circle', b)); tap(root, "It's not here", () => go('wrong', 'drop')); },
  done(root) { W.found(root); tap(root, 'Back home', () => go('home')); tap(root, 'Plan another trip', () => go('search')); },
  wrong(root) {
    chars(root).filter(c => !/siren/.test(c.src)).forEach((c, i) => c.style.animation = `wob ${1.1 + i * .25}s ease-in-out infinite`);
    tap(root, 'Find it with me', b => go('finder', 'circle', b)); tap(root, 'Wait for my fix', () => go('redraw', 'up')); tap(root, 'Ask a person', () => go('ask', 'up'));
  },
  ask(root) { tap(root, 'Back', back); tap(root, 'They showed me', b => go('found', 'circle', b)); tap(root, 'Find it with Siren', b => go('finder', 'circle', b)); },
  /* 06 (Arjun): the ride is not interrupted. Siren reroutes on her own and says so in one line. */
  wave(root) {
    controls(root, 'replan');
    const st = arj; arj = ''; const map = root.children[0], dist = $('[data-k=dist]', root), sheet = $('[data-k=sheet]', root), head = sheet.children[2].firstElementChild, verb = head.children[0], title = head.children[1], stat = $$('p', sheet.children[3]), ring = $('[data-k=pulse]', root).firstElementChild;
    const S = { '': ['Right to', 'Gate 2', 400, 'Last 200 m paused', 'Block C is moving.\nKeep riding to Gate 2.', 8000], d15: ['Next drop', 'Drop 15', 900, 'Block C ready in about 15 min', "I'll ping you when Block C is ready.", 7000], c: ['Ahead to', 'Block C', 200, 'Back on the chart', 'Block C is back on the chart.', 5000] }[st];
    verb.textContent = S[0]; title.textContent = S[1]; stat[1].textContent = S[3]; const bp = $('[data-k=bubble] p', root); bp.style.whiteSpace = 'pre-line'; bp.textContent = S[4];
    if (!st) ring.animate([{ transform: 'scale(.3)', opacity: .9 }, { transform: 'scale(1.25)', opacity: 0 }], { duration: 1500, iterations: RM ? 1 : Infinity, easing: 'ease-out' });
    let p = 0, seen = null, end = false; const draw = () => { const v = Math.round(lerp(S[2], 0, p) / 10) * 10; map.style.transform = `scale(1.08) translate(${lerp(6, -6, p)}px,${lerp(-8, 8, p)}px)`; if (v !== seen) { seen = v; dist.innerHTML = `${v} <span style="font-size:20px">m</span>`; } }; draw();
    const done = () => { if (end) return; end = true; if (st === 'c') return go('home'); if (st === 'd15') return go('redraw', 'up');
      verb.textContent = 'At'; setBubble(root, 'Stopped. Safe to read.'); later(1000, () => go('replan', 'up')); };
    every(100, () => { if (end) return; p = clamp(p + 100 / S[5]); draw(); if (p >= 1) done(); });
    $('[data-k=bubble]', root).addEventListener('click', done);
  },
  /* 07 (Arjun): stopped and safe to read. One suggested choice, one other, then Continue. */
  replan(root) {
    const rs = $$('[role=radio]', root), cta = $$('button', root).pop(); let k = 0;
    const set = n => { k = n; rs.forEach((r, i) => { const on = i === n, ps = $$('p', r), tg = $('[data-k=tag]', r); r.setAttribute('aria-checked', on); r.style.transition = 'background .25s'; r.style.background = on ? '#D4E86A' : '#25252C'; r.style.borderColor = on ? '#D4E86A' : '#2E2E37';
        ps.forEach((p, j) => p.style.color = on ? '#141416' : j === 2 ? '#B3B2BA' : '#F5F4EF'); if (tg) { tg.style.background = on ? '#141416' : '#D4E86A'; tg.style.color = on ? '#D4E86A' : '#141416'; } });
      anim(rs[n], [{ transform: 'scale(.97)' }, { transform: 'scale(1)' }], { duration: 300, easing: BACK }); };
    rs.forEach((r, i) => { r.addEventListener('click', () => set(i)); anim(r, [{ transform: 'translateY(30px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 460, delay: 420 + i * 90 }); });
    $('[role=radiogroup]', root).addEventListener('keydown', e => { const d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0; if (d) { e.preventDefault(); set((k + d + 2) % 2); rs[k].focus(); } });
    cta.addEventListener('click', () => { if (k === 0) { arj = 'd15'; go('wave'); } else go('redraw', 'up'); });
  },
  redraw(root) {
    const arjun = origin.redraw === 'replan' || origin.redraw === 'wave'; tap(root, 'Close', () => arjun ? go('replan', 'down') : back()); tap(root, 'See my options', () => arjun ? go('replan', 'down') : back());
    const ring = $('[role=img][aria-label^="About"]', root), sub = $$('p', root).find(p => /ping you/.test(p.textContent)), w = btn(root, 'Wait here'), bigw = $('[data-k=big]', root); let p = origin.redraw === 'wave' ? 80 : 32, ready = false;
    if (arjun) { bigw.innerHTML = 'Redrawing<br>Block C'; sub.textContent = "About 15 min. I'll ping you."; }
    w.addEventListener('click', () => { if (ready) { if (arjun) { arj = 'c'; go('wave'); } else { leg = 4; fresh = false; go('nav'); } } else { w.textContent = 'Waiting'; anim(ring, [{ transform: 'scale(1.06)' }, { transform: 'scale(1)' }], { duration: 400, easing: BACK }); } });
    every(60, () => { if (ready) return; p = Math.min(100, p + .9); ring.style.background = `conic-gradient(#D4E86A 0 ${p}%,#30303A ${p}% 100%)`;
      if (p >= 100) { ready = true; sub.textContent = arjun ? 'Done. Block C is back on the chart.' : 'Done. Temple Quarter is back on the chart.'; w.textContent = 'Take me there'; anim(w, [{ transform: 'scale(.9)' }, { transform: 'scale(1)' }], { duration: 400, easing: BACK }); } });
  },
  /* 10: no network. Siren sleeps, says what still holds, and the saved route carries on. */
  offline(root) {
    $$('p', root).filter(p => p.textContent.trim() === 'z').forEach((z, i) => z.style.animation = `bob ${1.8 + i * .4}s ease-in-out ${i * .3}s infinite`);
    const s = $('img[src*=siren_sleep]', root); if (s) s.style.animation = 'bob 4s ease-in-out infinite';
    $$('div', root).filter(d => /rotate\(45deg\)/.test(d.style.transform) && d.offsetWidth < 8).forEach((d, i) => d.animate([{ opacity: 1 }, { opacity: .25 }, { opacity: 1 }], { duration: 1800 + i * 300, iterations: RM ? 1 : Infinity }));
    tap(root, 'Continue saved route', () => { leg = 3; fresh = false; off = true; go('nav'); }); tap(root, 'Nearest counter', () => go('ask', 'up'));
    tap(root, 'Home', () => go('home')); tap(root, 'Talk to Siren', () => go('talk', 'up')); tap(root, 'Explore', () => go('city'));
  },
  finder(root) {
    tap(root, 'Stop looking', back);
    const beam = $('[role=img][aria-label^="Siren"]', root), wedge = beam.firstElementChild, num = $('[data-k=big]', root), word = num.nextElementSibling, t0 = performance.now(); let state = '';
    const set = (s, txt) => { if (state === s) return; state = s; word.textContent = txt; anim(word, [{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300 }); if (s !== 'left') anim(root, [{ background: '#111114' }, { background: s === 'near' ? '#2A3312' : '#1C2210' }], { duration: 500 }); };
    every(50, () => { const t = clamp((performance.now() - t0) / (RM ? 2000 : 9000)), turn = clamp(t / .45);
      beam.style.transform = `rotate(${lerp(-40, 0, turn * turn * (3 - 2 * turn))}deg)`; num.textContent = Math.round(lerp(120, 6, t)) + ' m';
      if (t < .42) set('left', 'to your left'); else if (t < .8) { set('ahead', 'straight ahead'); wedge.style.opacity = .5; } else { set('near', 'very close'); wedge.style.opacity = .8; wedge.style.clipPath = 'polygon(50% 50%,12% 0,88% 0)'; wedge.style.animation = 'halo .7s ease-in-out infinite'; }
      if (t >= 1 && state !== 'here') { state = 'here'; go('found', 'circle', $('img[src*=siren_look]', root)); } });
  },
  found(root) {
    $$('div', root).filter(d => /rotate\(45deg\)/.test(d.style.transform) && d.offsetWidth < 14).forEach((b, i) => anim(b, [{ transform: 'translateY(-400px) rotate(0deg)', opacity: 0 }, { transform: 'rotate(45deg)', opacity: 1 }], { duration: 900 + i * 120, delay: 200 + i * 60, easing: 'cubic-bezier(.3,1.3,.5,1)' }));
    chars(root).filter(c => !/siren/.test(c.src)).forEach((c, i) => c.style.animation = `bob ${1.4 + i * .3}s ease-in-out infinite`);
    tap(root, 'Pin it here', () => go('pinned')); tap(root, 'Not now', () => go('home'));
  },
  pinned(root) {
    tap(root, 'Back', () => go('found', 'down')); tap(root, 'Undo', () => go('found', 'down')); tap(root, 'Done', () => go('home'));
    const snack = btn(root, 'Undo').parentElement; anim(snack, [{ transform: 'translateY(80px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, delay: 500, easing: BACK });
    const bar = $$('[data-k=sheet] div', root).find(d => d.style.height === '3px' && d.style.width === '118px'); anim(bar, [{ width: '0px' }, { width: '118px' }], { duration: 1100, delay: 900, easing: IO });
    const spin = $$('[data-k=sheet] div', root).find(d => /transparent/.test(d.style.borderRightColor)); if (spin) spin.style.animation = 'spin 1s linear infinite';
  },
};

/* ---------- launch: Siren grows out of the lighthouse lamp, then settles into the home screen ---------- */
async function launch() {
  stage.innerHTML = ''; cur = null; name = 'launch';
  const sc = document.createElement('div'); sc.className = 'sc'; sc.style.zIndex = 2;
  sc.innerHTML = `<img src="assets/launch_0.png" alt="A lighthouse on a small planet, under the word Siren" style="position:absolute;inset:0;width:390px;height:844px">
  <div id="glow" style="position:absolute;inset:0;background:#FFD36B;clip-path:circle(0px at 194px 604px)"><div id="eyes" style="position:absolute;left:0;right:0;top:372px;display:flex;justify-content:center;gap:56px;opacity:0"><i style="width:26px;height:38px;border-radius:50%;background:#111114"></i><i style="width:26px;height:38px;border-radius:50%;background:#111114"></i></div></div>`;
  stage.appendChild(sc); const glow = $('#glow', sc), eyes = $('#eyes', sc);
  await wait(900);
  await anim(glow, [{ clipPath: 'circle(0px at 194px 604px)' }, { clipPath: 'circle(60px at 194px 604px)' }, { clipPath: 'circle(1000px at 194px 604px)' }], { duration: 1100, easing: IO }).finished;
  anim(eyes, [{ opacity: 0, transform: 'scale(.6)' }, { opacity: 1, transform: 'scale(1)' }], { duration: 300, easing: BACK });
  await wait(450); await anim(eyes, [{ translate: '0 0' }, { translate: '-46px 0' }, { translate: '46px 0' }, { translate: '0 0' }], { duration: 1100, easing: IO }).finished;
  await anim(eyes, [{ scale: '1 1' }, { scale: '1 .1' }, { scale: '1 1' }], { duration: 260 }).finished;
  const home = document.createElement('div'); home.className = 'sc'; home.innerHTML = FR.home; stage.insertBefore(home, sc); cur = home; name = 'home';
  const root = home.firstElementChild, orb = rect($('img[src*=siren_smile]', root)), cx = orb.x + orb.w / 2, cy = orb.y + orb.h / 2;
  anim(eyes, [{ opacity: 1 }, { opacity: 0 }], { duration: 200 });
  [...root.children[0].children].slice(1).concat([...root.children].slice(1)).forEach((el, i) => anim(el, [{ transform: 'translateY(40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 560, delay: 380 + i * 70 }));
  await anim(sc, [{ clipPath: `circle(1000px at ${cx}px ${cy}px)` }, { clipPath: `circle(30px at ${cx}px ${cy}px)` }], { duration: 750, easing: IO }).finished;
  sc.remove(); W.home(root);
}
$$('[data-jump]').forEach(b => b.addEventListener('click', () => { busy = false; stage.innerHTML = ''; cur = null; name = ''; origin = {}; reopen = fast = off = false; leg = 0; arj = ''; fresh = b.dataset.jump === 'nav'; go(b.dataset.jump); }));
window.__go = go;
go(location.hash ? location.hash.slice(1) : 'launch');
})();
