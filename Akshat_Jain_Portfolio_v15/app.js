/* ============================================================
   EDIT ME: public details. Empty values are hidden automatically.
   ============================================================ */
const CONTACT = {
  email: "aksworkspie@gmail.com",      // e.g. "akshat.jain@example.com"
  linkedin: "https://www.linkedin.com/in/akshatjainofficial/",   // e.g. "https://www.linkedin.com/in/your-handle/"
  employer: "Fortune 500 materials science company", // how your employer is described on the site
};

{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const ss = { get(k) { try { return sessionStorage.getItem(k); } catch { return null; } }, set(k, v) { try { sessionStorage.setItem(k, v); } catch {} } };
const onView = (el, cb, th = 0.15) => { const io = new IntersectionObserver(es => es.forEach(e => cb(e.isIntersecting, e)), { threshold: th }); io.observe(el); return io; };
const ease3 = t => 1 - Math.pow(1 - t, 3);

/* ---------- contact config ---------- */
$("#employer").textContent = CONTACT.employer;
{
  const cta = $("#cta"), soc = $("#soc");
  const copy = async btn => { try { await navigator.clipboard.writeText(CONTACT.email); const o = btn.textContent; btn.textContent = "✓ Copied"; setTimeout(() => btn.textContent = o, 1500); } catch {} };
  if (CONTACT.email) {
    $("#rowEmail").hidden = false; $("#mailTxt").textContent = CONTACT.email;
    cta.insertAdjacentHTML("beforeend", `<a class="btn" href="mailto:${esc(CONTACT.email)}">Send an email ↗</a><button class="btn ghost" type="button" id="copyMail">⧉ Copy email</button><a class="btn ghost" href="dashboards.html">Live dashboards ↗</a>`);
    $("#copyMail").addEventListener("click", e => copy(e.currentTarget));
    $("#cp2").addEventListener("click", e => copy(e.currentTarget));
  } else {
    cta.insertAdjacentHTML("beforeend", `<a class="btn" href="dashboards.html">Live dashboards ↗</a><a class="btn ghost" href="#work">See the projects</a>`);
  }
  if (CONTACT.linkedin) soc.insertAdjacentHTML("afterbegin", `<a href="${esc(CONTACT.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn" title="LinkedIn"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg></a>`);
}

/* ---------- hero word sizing: PORTFOLIO spans the screen, role sits under its left edge ---------- */
const hero = $("#home"), hw = $("#hword"), role = $("#hrole");
const widthAt = (el, fs) => { el.style.fontSize = fs + "px"; return el.getBoundingClientRect().width || el.offsetWidth || 1; };
const fitHero = () => {
  const W = hero.clientWidth, H = hero.clientHeight, mob = W < 760;
  const fs = Math.min(260, 100 * W * (mob ? .9 : .86) / widthAt(hw, 100)); hw.style.fontSize = fs.toFixed(1) + "px";
  hw.style.setProperty("--top", (mob ? H * .62 : H * .58).toFixed(0) + "px");
  const r = hw.getBoundingClientRect(), hr = hero.getBoundingClientRect();
  role.style.setProperty("--rl", (r.left - hr.left + fs * .05).toFixed(0) + "px");
  role.style.setProperty("--rt", (r.bottom - hr.top + fs * .02).toFixed(0) + "px");
};
fitHero(); document.fonts.ready.then(fitHero); addEventListener("resize", fitHero);

/* ---------- intro: dot falls, ! forms and tips, AKSHAT flies in, flips to PORTFOLIO, lands in the hero ---------- */
const startHero = [];
{
  const ld = $("#loader"), word = $("#ldword");
  let done = false;
  const reveal = () => { document.body.classList.remove("pre"); startHero.splice(0).forEach(f => f()); };
  const finish = () => { if (done) return; done = true; ld.classList.add("land"); word.style.opacity = 0; reveal(); document.body.style.overflow = ""; ss.set("seen", "1"); setTimeout(() => ld.remove(), 900); };
  if (reduce || ss.get("seen")) { ld.remove(); document.fonts.ready.then(() => { fitHero(); reveal(); }); }
  else {
    document.body.style.overflow = "hidden";
    ld.addEventListener("click", finish);
    const T = (ms, f) => setTimeout(() => { if (!done) f(); }, ms);
    const NAME = "AKSHAT", FINAL = "PORTFOLIO";
    word.innerHTML = FINAL.split("").map(() => "<span></span>").join("");
    const sp = $$("span", word);
    const center = () => { const r = word.getBoundingClientRect(); word.style.left = ((innerWidth - r.width) / 2) + "px"; word.style.top = ((innerHeight - r.height) / 2) + "px"; };
    document.fonts.ready.then(() => {
      if (done) return;
      word.style.fontSize = (Math.min(200, 100 * innerWidth * .8 / widthAt(hw, 100))).toFixed(1) + "px"; fitHero();
      sp.forEach((s, i) => { s.textContent = NAME[i] || ""; s.style.display = NAME[i] ? "" : "none";
        const a = (Math.random() - .5);
        s.style.transform = `translate(${(Math.random() - .5) * innerWidth * .7}px,${(Math.random() - .7) * innerHeight * .6}px) rotateX(${a * 540}deg) rotateY(${(Math.random() - .5) * 400}deg) rotateZ(${a * 200}deg) scale(.4)`; });
      word.style.transform = "none"; center();
      T(150, () => ld.classList.add("lit"));
      T(300, () => ld.classList.add("drop"));
      T(1400, () => ld.classList.add("bang"));
      T(2300, () => ld.classList.add("tip"));
      NAME.split("").forEach((_, i) => T(2450 + i * 150, () => sp[i].classList.add("in")));
      T(4300, () => ld.classList.add("word"));
      FINAL.split("").forEach((c, i) => {
        T(5200 + i * 120, () => { sp[i].style.display = ""; sp[i].classList.add("flip"); });
        T(5200 + i * 120 + 140, () => { sp[i].textContent = c; sp[i].classList.remove("flip"); sp[i].style.transform = "none"; sp[i].classList.add("in"); center(); });
      });
      T(6700, () => { // glide into the hero position
        fitHero();
        const a = word.getBoundingClientRect(), b = hw.getBoundingClientRect(), s = b.width / a.width;
        word.style.transformOrigin = "0 0"; word.classList.add("fly");
        word.style.transform = `translate(${b.left - a.left}px,${b.top - a.top}px) scale(${s})`;
      });
      T(7750, finish);
    });
    setTimeout(finish, 11000);
  }
}

/* ---------- nav ---------- */
const nav = $("#nav"), links = $("#links"), menu = $("#menu");
menu.addEventListener("click", () => { const o = links.classList.toggle("open"); menu.setAttribute("aria-expanded", o); });
links.addEventListener("click", e => { if (e.target.tagName === "A") { links.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); } });
["home", "about-me", "services", "work", "play", "education", "contact"].forEach(id => {
  new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) $$("a", links).forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + id)); }), { rootMargin: "-45% 0px -50% 0px" }).observe(document.getElementById(id));
});
const prog = $("#prog");

/* ---------- scroll velocity: ghosted, RGB-split type while the page moves ---------- */
{
  const root = document.documentElement; let last = scrollY, v = 0, raf = 0, live = false;
  const tick = () => {
    const d = scrollY - last; last = scrollY; v += (d - v) * .35;
    prog.style.width = (100 * scrollY / Math.max(1, root.scrollHeight - innerHeight)).toFixed(2) + "%";
    if (!reduce) { root.style.setProperty("--gy", clamp(v * .7, -24, 24).toFixed(1) + "px"); root.style.setProperty("--ga", Math.min(.45, Math.abs(v) / 55).toFixed(3)); }
    if (Math.abs(v) > .05 || d) raf = requestAnimationFrame(tick); else { live = false; root.style.setProperty("--ga", 0); }
  };
  addEventListener("scroll", () => { if (!live) { live = true; raf = requestAnimationFrame(tick); } }, { passive: true });
}

/* ---------- hero: light-built portrait (static → portrait, scatters upward on scroll) ---------- */
{
  const c = $("#portrait"), g = c.getContext("2d");
  const img = new Image(); img.src = window.PORTRAIT || "assets/img/portrait.webp";
  let N = 0, hx, hy, x, y, vx, vy, sz, br, dl, dx, dy, W = 0, H = 0, t0 = 0, started = false, raf = 0, running = false, mouse = [-9999, -9999], lastMove = 0, scrollP = 0;
  const NOISE = .75, ASM = 1.25;
  const build = () => {
    if (!img.complete || !img.naturalWidth) return;
    const d = Math.min(2, devicePixelRatio || 1); W = c.clientWidth; H = c.clientHeight; if (!W || !H) return;
    c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    const mob = W < 760, ph = mob ? H * .8 : H * 1.0, pw = ph * img.naturalWidth / img.naturalHeight;
    const ox = (W - pw) / 2, oy = H - ph;
    const step = mob ? 2.3 : Math.max(2.2, ph / 390);
    const ow = Math.round(pw / step), oh = Math.round(ph / step), o = document.createElement("canvas"); o.width = ow; o.height = oh;
    const x2 = o.getContext("2d"); x2.drawImage(img, 0, 0, ow, oh); let px; try { px = x2.getImageData(0, 0, ow, oh).data; } catch { return; }
    const A = [];
    for (let j = 0; j < oh; j++) for (let i = 0; i < ow; i++) {
      const k = (j * ow + i) * 4; if (px[k + 3] < 110) continue;
      const cx = i / ow - .5, top = Math.max(0, 1 - j / (oh * .5));
      let l = px[k] / 255 * (1 + .9 * top * Math.max(0, 1 - Math.abs(cx) * 1.6));          // spotlight from above
      const p = clamp((l - .13) / .36); if (Math.random() > Math.pow(p, .9) * .96) continue;
      A.push([ox + i * step + (Math.random() - .5) * step, oy + j * step + (Math.random() - .5) * step, clamp(l)]);
    }
    N = A.length; const F = n => new Float32Array(n);
    hx = F(N); hy = F(N); x = F(N); y = F(N); vx = F(N); vy = F(N); sz = F(N); br = F(N); dl = F(N); dx = F(N); dy = F(N);
    A.forEach(([a, b, l], i) => { hx[i] = a; hy[i] = b; br[i] = l; sz[i] = step * (.42 + l * .3); x[i] = started ? a : Math.random() * W; y[i] = started ? b : Math.random() * H;
      dl[i] = (b - oy) / ph * .55 + Math.random() * .25; const an = (Math.random() - .5) * 2.4; dx[i] = Math.sin(an) * (80 + Math.random() * 420); dy[i] = -(120 + Math.random() * 520) * Math.cos(an * .5); });
    kick();
  };
  const draw = noiseA => {
    g.clearRect(0, 0, W, H);
    const fade = 1 - scrollP * .92;
    for (let b = 0; b < 4; b++) {
      g.fillStyle = `rgba(255,255,255,${((.5 + b * .17) * fade).toFixed(3)})`; g.beginPath();
      for (let i = 0; i < N; i++) { if (Math.min(3, br[i] * 4 | 0) !== b) continue; g.rect(x[i] + dx[i] * scrollP, y[i] + dy[i] * scrollP, sz[i], sz[i]); }
      g.fill();
    }
  };
  const frame = t => {
    if (!running) return;
    let moving = false; const e = started ? (t - t0) / 1000 : 0;
    if (e < NOISE && !reduce) { for (let i = 0; i < N; i += 1) { x[i] = Math.random() * W; y[i] = Math.random() * H; } draw(); raf = requestAnimationFrame(frame); return; }
    const a = e - NOISE;
    for (let i = 0; i < N; i++) {
      if (a < ASM + .8 && !reduce) { const p = clamp((a - dl[i]) / ASM), k = ease3(p);
        if (p <= 0) { x[i] += (Math.random() - .5) * 6; y[i] += (Math.random() - .5) * 6; } else { x[i] += (hx[i] - x[i]) * (k * .35 + .02); y[i] += (hy[i] - y[i]) * (k * .35 + .02); }
        moving = true; continue; }
      const ddx = x[i] - mouse[0], ddy = y[i] - mouse[1], d2 = ddx * ddx + ddy * ddy;
      if (d2 < 6400) { const f = (6400 - d2) / 6400 * 1.8, dd = Math.sqrt(d2) || 1; vx[i] += ddx / dd * f; vy[i] += ddy / dd * f; }
      vx[i] += (hx[i] - x[i]) * .06; vy[i] += (hy[i] - y[i]) * .06; vx[i] *= .8; vy[i] *= .8; x[i] += vx[i]; y[i] += vy[i];
      if (!moving && (Math.abs(vx[i]) > .03 || Math.abs(vy[i]) > .03)) moving = true;
    }
    draw();
    if (moving || t - lastMove < 300) raf = requestAnimationFrame(frame); else running = false;
  };
  const kick = () => { if (!running && N && started) { running = true; raf = requestAnimationFrame(frame); } };
  img.onload = build; if (img.complete) build();
  startHero.push(() => { started = true; t0 = performance.now(); if (reduce) for (let i = 0; i < N; i++) { x[i] = hx[i]; y[i] = hy[i]; } kick(); });
  new ResizeObserver(() => { cancelAnimationFrame(raf); running = false; build(); }).observe(c);
  hero.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); mouse = [e.clientX - r.left, e.clientY - r.top]; lastMove = performance.now(); kick(); });
  hero.addEventListener("pointerleave", () => { mouse = [-9999, -9999]; });
  addEventListener("scroll", () => {
    const p = clamp(scrollY / (hero.offsetHeight * .85)); if (Math.abs(p - scrollP) < .002) return;
    scrollP = reduce ? 0 : p; hw.style.setProperty("--wy", (p * -90).toFixed(1) + "px"); role.style.setProperty("--wo", (1 - p * 1.4).toFixed(3));
    if (!running && N && started) draw();
  }, { passive: true });
}

/* ---------- static band left behind by the portrait ---------- */
{
  const c = $("#sparkle"), g = c.getContext("2d"); let pts = [], on = false, raf = 0;
  const size = () => { const d = Math.min(2, devicePixelRatio || 1); c.width = c.clientWidth * d; c.height = c.clientHeight * d; g.setTransform(d, 0, 0, d, 0, 0);
    pts = Array.from({ length: Math.min(2200, c.clientWidth * 1.6 | 0) }, () => [Math.random() * c.clientWidth, Math.pow(Math.random(), 1.8) * c.clientHeight * .9, Math.random() * 1.4 + .3, Math.random() * 6.28]); };
  const draw = t => { g.clearRect(0, 0, c.clientWidth, c.clientHeight); g.fillStyle = "#fff"; for (const p of pts) { g.globalAlpha = (.12 + .88 * Math.abs(Math.sin(t * .0015 + p[3] * 9))) * (1 - p[1] / c.clientHeight); g.fillRect(p[0], p[1], p[2], p[2]); } if (on) raf = requestAnimationFrame(draw); };
  new ResizeObserver(() => { size(); draw(0); }).observe(c);
  onView(c, v => { if (v && !on && !reduce) { on = true; raf = requestAnimationFrame(draw); } if (!v) { on = false; cancelAnimationFrame(raf); } }, 0);
}

/* ---------- intro card types itself out ---------- */
{
  const el = $("#type");
  const walk = n => { for (const ch of [...n.childNodes]) { if (ch.nodeType === 3) { const f = document.createDocumentFragment(); [...ch.textContent].forEach(k => { const s = document.createElement("span"); s.className = "ch"; s.textContent = k; f.append(s); }); ch.replaceWith(f); } else if (ch.nodeType === 1) walk(ch); } };
  walk(el); const cs = $$(".ch", el), caret = document.createElement("i"); caret.className = "caret";
  let i = 0, go = false;
  const run = () => { const n = Math.min(cs.length, i + 3); for (; i < n; i++) cs[i].classList.add("on"); cs[i - 1].after(caret); if (i < cs.length) requestAnimationFrame(run); };
  if (reduce) cs.forEach(s => s.classList.add("on")); else onView(el, v => { if (v && !go) { go = true; el.prepend(caret); run(); } }, .4);
}

/* ---------- the stack: rotating skill sphere (drag, inertia, hover, filter by area) ---------- */
{
  const AREAS = { fin: "Finance", aut: "Automation", ana: "Analytics", del: "Delivery" };
  const SK = [["GR/IR", "fin", 1], ["Procure-to-Pay", "fin", 1], ["Accounts Payable", "fin"], ["Reconciliations", "fin", 1], ["Payment blocks", "fin"], ["Vendor recon", "fin"], ["Employee recon", "fin"], ["Advances", "fin"], ["Ageing analysis", "fin"], ["Month-end support", "fin"], ["BlackLine", "fin"], ["Internal controls", "fin", 1],
    ["Excel VBA", "aut", 1], ["SAP GUI scripting", "aut", 1], ["Outlook automation", "aut", 1], ["Business rules", "aut"], ["Exception logging", "aut"], ["Audit trails", "aut"], ["Draft-mode fallback", "aut"], ["Power Automate · learning", "aut"], ["Power Query M · learning", "aut"],
    ["Power BI", "ana", 1], ["DAX", "ana"], ["Power Pivot", "ana"], ["KPI design", "ana"], ["Data modelling", "ana"], ["Management reporting", "ana"], ["SQL · learning", "ana"], ["Excel with AI", "ana"],
    ["UAT", "del"], ["Test packs", "del", 1], ["SOPs", "del"], ["RACI", "del"], ["Process mapping", "del"], ["Root-cause analysis", "del"], ["Lean", "del"], ["Requirements", "del"], ["Handover", "del"], ["S/4HANA concepts", "del"]];
  // interleave areas so colours spread evenly over the sphere
  const by = Object.keys(AREAS).map(k => SK.filter(s => s[1] === k)), mix = [];
  while (by.some(a => a.length)) by.forEach(a => a.length && mix.push(a.shift()));
  const sp = $("#sphere"), lg = $("#legend");
  sp.innerHTML = mix.map(([t, c, core]) => `<span data-c="${c}" class="${core ? "core" : ""}">${esc(t)}</span>`).join("");
  $("#stack-list").innerHTML = SK.map(([t]) => `<li>${esc(t)}</li>`).join("");
  lg.innerHTML = Object.entries(AREAS).map(([k, v]) => `<button type="button" aria-pressed="false" data-c="${k}" style="--c:var(--c-${k})"><i></i>${v}</button>`).join("");
  document.documentElement.style.cssText += ";--c-fin:#ff3d2e;--c-aut:#ff9a3d;--c-ana:#9fa8ff;--c-del:#3ddc97";
  const els = $$("span", sp), N = els.length;
  const base = els.map((_, i) => { const y = 1 - (i + .5) / N * 2, r = Math.sqrt(1 - y * y), th = i * 2.399963; return [Math.cos(th) * r, y, Math.sin(th) * r]; });
  let rx = -.25, ry = 0, vx = .0012, vy = .0035, on = false, raf = 0, drag = null, hover = false;
  const frame = () => {
    if (!on) return;
    if (!drag) { const k = hover ? .9 : .985; vx = vx * k + (hover ? 0 : .0012 * (1 - k)); vy = vy * k + (hover ? 0 : .0035 * (1 - k)); }
    rx += vx; ry += vy;
    const W = sp.clientWidth, H = sp.clientHeight, R = Math.min(W * (W < 600 ? .36 : .42), H * .46), cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
    base.forEach(([x, y, z], i) => {
      const x1 = x * cy + z * sy, z1 = -x * sy + z * cy, y1 = y * cx - z1 * sx, z2 = y * sx + z1 * cx, d = (z2 + 1) / 2;
      els[i].style.transform = `translate(-50%,-50%) translate3d(${(x1 * R * 1.18).toFixed(1)}px,${(y1 * R).toFixed(1)}px,0) scale(${(.55 + .5 * d).toFixed(3)})`;
      els[i].style.opacity = (.14 + .86 * d * d).toFixed(2); els[i].style.zIndex = Math.round(d * 100);
      els[i].style.filter = d < .3 ? "blur(1px)" : "";
    });
    raf = requestAnimationFrame(frame);
  };
  sp.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY }; sp.classList.add("drag"); sp.setPointerCapture(e.pointerId); });
  sp.addEventListener("pointermove", e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag = { x: e.clientX, y: e.clientY }; vy = dx * .004; vx = -dy * .004; });
  const up = () => { drag = null; sp.classList.remove("drag"); };
  sp.addEventListener("pointerup", up); sp.addEventListener("pointercancel", up);
  els.forEach(el => { el.addEventListener("pointerenter", () => hover = true); el.addEventListener("pointerleave", () => hover = false); });
  lg.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const was = b.getAttribute("aria-pressed") === "true";
    $$("button", lg).forEach(x => x.setAttribute("aria-pressed", "false")); els.forEach(s => s.classList.remove("lit")); sp.classList.remove("filter");
    if (!was) { b.setAttribute("aria-pressed", "true"); sp.classList.add("filter"); els.forEach(s => s.classList.toggle("lit", s.dataset.c === b.dataset.c)); } });
  onView(sp, v => { if (v && !on) { on = true; if (reduce) { vx = vy = 0; frame(); on = false; } else raf = requestAnimationFrame(frame); } if (!v) { on = false; cancelAnimationFrame(raf); } }, 0);
}

/* ---------- services ---------- */
{
  const SV = [
    ["Finance process automation", "Excel VBA tools driving SAP GUI and Outlook", "Recurring finance work turned into configurable tools with draft mode, validation and logs built in from day one. Gen AI helps generate and parameterise the scripts so tools adapt to changing inputs.", ["Excel VBA", "SAP GUI", "Outlook", "Gen AI", "Config sheets"]],
    ["Reconciliation & controls", "GR/IR, vendor, employee and advances", "Owned end to end: ageing, root cause, follow-up evidence and clearing until balances are right.", ["GR/IR", "P2P", "Payment blocks", "BlackLine"]],
    ["Power BI reporting", "Dashboards management actually reads", "What is open, how old, who owns it and what moved this month, built on clean, standardized inputs.", ["Power BI", "DAX", "Power Pivot", "KPI design"]],
    ["Process standardization", "Free text into shared definitions", "Reason, root cause and action plan structures that make status countable across regions.", ["Data quality", "Lean", "Root cause"]],
    ["Testing, SOPs & handover", "Tools that survive their builder", "Scenario test packs, evidence sets, SOPs and RACI so a tool passes review and keeps running.", ["UAT", "Test packs", "SOP", "RACI"]],
  ];
  const ol = $("#svc");
  ol.innerHTML = SV.map(([h, s, p, c], i) => `<li class="gx"><button type="button" aria-expanded="false" aria-controls="sv${i}"><span class="n">0${i + 1}</span><h3>${h}</h3><p>${s}</p><span class="ar" aria-hidden="true">↘</span></button><div class="more" id="sv${i}"><p style="margin:0 0 10px">${p}</p>${c.map(x => `<span class="chip">${x}</span>`).join("")}</div></li>`).join("");
  ol.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const li = b.parentElement, o = li.classList.toggle("open"); b.setAttribute("aria-expanded", o); });
}

/* ---------- reveals: glitch slice in, fade up ---------- */
{
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .2 });
  $$(".gx, .rv").forEach(el => io.observe(el));
}

/* ---------- laptops tilt toward you as they reach the centre ---------- */
{
  const devs = $$(".device");
  const upd = () => devs.forEach(d => { const r = d.getBoundingClientRect(), p = clamp(1 - (r.top + r.height / 2) / innerHeight), f = d.closest(".flip") ? -1 : 1;
    d.style.setProperty("--ry", (f * -18 * (1 - p * 1.15)).toFixed(2) + "deg"); d.style.setProperty("--rx", (9 * (1 - p)).toFixed(2) + "deg"); });
  if (!reduce && innerWidth > 900) { addEventListener("scroll", upd, { passive: true }); upd(); }
}

/* ---------- seeded RNG ---------- */
const rng = seed => () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
const fmt = v => Math.abs(v) >= 1e6 ? (v / 1e6).toFixed(2) + "M" : Math.abs(v) >= 1e3 ? (v / 1e3).toFixed(1) + "K" : Math.round(v) + "";

/* ---------- P1: automation control panel (recreated, fictional) ---------- */
{
  const svg = $("#autoSvg"), scr = $("#autoScreen"), vid = $("video", scr);
  const ROWS = [["Northwind Polymers", "RNB", 63], ["Kestrel Logistics", "BNR", 41], ["Bluefin Coatings", "RNB", 97], ["Arcadia Freight", "RNB", 18], ["Halden Chemicals", "BNR", 132], ["Orion Packaging", "RNB", 55]];
  const T = (x, y, s, o = "") => `<text x="${x}" y="${y}" ${o}>${s}</text>`;
  let h = `<defs><linearGradient id="bt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a46"/><stop offset="1" stop-color="#e0431f"/></linearGradient></defs>
  <rect width="960" height="600" fill="#f4f5f7"/>
  <rect width="960" height="34" fill="#1f2a24"/><circle cx="18" cy="17" r="5" fill="#ff5f57"/><circle cx="34" cy="17" r="5" fill="#febc2e"/><circle cx="50" cy="17" r="5" fill="#28c840"/>
  ${T(480, 22, "GRIR_Automation.xlsm · Read only", 'text-anchor="middle" fill="#cfe" font-size="12" font-family="Inter Tight,sans-serif"')}
  <rect y="34" width="960" height="40" fill="#fff"/>${["File", "Home", "Insert", "Data", "Developer", "Automate"].map((t, i) => T(20 + i * 74, 58, t, 'font-size="12" fill="#444" font-family="Inter Tight,sans-serif"')).join("")}
  <rect y="74" width="960" height="1" fill="#dde"/>
  <g font-family="Inter Tight,sans-serif">
  ${T(24, 108, "STEP 1 · FOLLOW-UP ENGINE", 'font-size="13" font-weight="800" fill="#e0431f"')}
  ${T(24, 124, "Owner lookup in SAP is read only. Nothing is sent without passing validation.", 'font-size="10.5" fill="#777"')}`;
  const btn = (id, x, y, w, label, main) => `<g id="${id}"><rect x="${x}" y="${y}" width="${w}" height="34" rx="6" fill="${main ? "url(#bt)" : "#fff"}" stroke="${main ? "none" : "#e0431f"}"/>${T(x + w / 2, y + 22, label, `text-anchor="middle" font-size="12" font-weight="700" fill="${main ? "#fff" : "#e0431f"}"`)}</g>`;
  h += btn("b1", 24, 138, 200, "Follow-up · new email", 1) + btn("b2", 236, 138, 200, "Reminders · existing chains", 0) + btn("b3", 24, 182, 412, "▶  RUN ALL  (follow-up, then reminders)", 1);
  h += T(24, 248, "STEP 2 · OUTPUTS", 'font-size="13" font-weight="800" fill="#e0431f"') + btn("b4", 24, 260, 128, "Email to PDF", 0) + btn("b5", 160, 260, 146, "Refresh dashboard", 1) + btn("b6", 314, 260, 122, "Action list", 0);
  h += `<rect x="24" y="314" width="412" height="8" rx="4" fill="#e6e7ea"/><rect id="prog" x="24" y="314" width="0" height="8" rx="4" fill="#e0431f"/>${T(24, 340, "Idle", 'id="ptxt" font-size="11" fill="#666"')}`;
  // config table
  const CFG = [["Data sheet", "Working file · row 12"], ["Mode", "Draft (safe default)"], ["Reminder gap", "3 working days"], ["Escalate after", "Reminder 2"], ["Regions", "Region A · B · C · D"], ["Output", "PDF + dashboard"], ["Log", "One line per item"]];
  h += `<rect x="470" y="94" width="466" height="252" rx="8" fill="#fff" stroke="#e3e4e8"/>${T(486, 118, "CURRENT CONFIGURATION (live from settings sheets)", 'font-size="11" font-weight="800" fill="#1f2a24"')}`;
  CFG.forEach(([k, v], i) => { const y = 132 + i * 29; h += `<rect x="478" y="${y}" width="450" height="27" fill="${i % 2 ? "#fff" : "#f6f7f9"}"/>${T(490, y + 18, k, 'font-size="11.5" fill="#666"')}${T(660, y + 18, v, 'font-size="11.5" fill="#222" font-weight="600"')}`; });
  // action list
  h += `<rect x="24" y="360" width="912" height="200" rx="8" fill="#fff" stroke="#e3e4e8"/>${T(40, 384, "ACTION LIST", 'font-size="11" font-weight="800" fill="#1f2a24"')}`;
  ["Line", "Supplier", "Type", "Age (days)", "Owner check", "Status"].forEach((c, i) => h += T([40, 120, 360, 450, 560, 720][i], 408, c, 'font-size="10.5" fill="#888" font-weight="700"'));
  ROWS.forEach(([s, t, a], i) => { const y = 418 + i * 23; h += `<rect id="r${i}" x="30" y="${y}" width="900" height="22" fill="transparent"/>${T(40, y + 15, "L-04" + (12 + i * 7), 'font-size="11" fill="#555" font-family="JetBrains Mono,monospace"')}${T(120, y + 15, s, 'font-size="11.5" fill="#222"')}${T(360, y + 15, t, 'font-size="11" fill="#555"')}${T(450, y + 15, a, 'font-size="11" fill="#555"')}${T(560, y + 15, "·", `id="o${i}" font-size="11" fill="#999"`)}<rect id="sb${i}" x="716" y="${y + 3}" width="120" height="17" rx="8" fill="#eef0f3"/>${T(776, y + 15, "Open", `id="s${i}" text-anchor="middle" font-size="10.5" fill="#666" font-weight="700"`)}`; });
  h += `</g><rect y="574" width="960" height="26" fill="#e9eaed"/>${["Home", "Settings", "Mailboxes", "Action List", "Dashboard", "Log"].map((t, i) => `<rect x="${8 + i * 92}" y="576" width="88" height="22" fill="${i ? "#e9eaed" : "#fff"}"/>` + T(52 + i * 92, 591, t, 'text-anchor="middle" font-size="11" fill="#333" font-family="Inter Tight,sans-serif"')).join("")}
  <g id="cur" transform="translate(700 520)"><path d="M0 0 L0 18 L5 13 L9 22 L12 21 L8 12 L15 12 Z" fill="#111" stroke="#fff" stroke-width="1.2"/></g>`;
  svg.innerHTML = h;
  const S = id => svg.getElementById ? svg.querySelector("#" + id) : null;
  const OUT = [["Drafted", "#dbeafe", "#1d4ed8"], ["Reminder 1", "#fff1e6", "#c2410c"], ["Drafted", "#dbeafe", "#1d4ed8"], ["Skipped · < 30d", "#eef0f3", "#666"], ["Escalated", "#fde2dd", "#b91c1c"], ["Drafted", "#dbeafe", "#1d4ed8"]];
  let t0 = 0, on = false, raf = 0;
  const reset = () => ROWS.forEach((_, i) => { S("s" + i).textContent = "Open"; S("s" + i).setAttribute("fill", "#666"); S("sb" + i).setAttribute("fill", "#eef0f3"); S("o" + i).textContent = "·"; S("r" + i).setAttribute("fill", "transparent"); });
  const tick = t => {
    if (!on) return; if (!t0) t0 = t;
    const e = ((t - t0) / 1000) % 9;
    const cur = S("cur"), b3 = S("b3");
    const cp = clamp(e / 1.2), x = 700 + (220 - 700) * cp, y = 520 + (198 - 520) * cp;
    cur.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
    b3.style.opacity = e > 1.2 && e < 1.5 ? .6 : 1;
    const p = clamp((e - 1.4) / 5.6);
    S("prog").setAttribute("width", (412 * p).toFixed(1));
    S("ptxt").textContent = e < 1.4 ? "Idle" : p < 1 ? `Running · ${Math.round(p * 100)}% · line ${Math.min(6, Math.floor(p * 6) + 1)} of 6` : "Complete · 6 lines · 0 errors · log written";
    if (e < 0.05) reset();
    ROWS.forEach((_, i) => {
      const k = Math.floor(p * 6);
      if (p > 0 && i === k && p < 1) S("r" + i).setAttribute("fill", "#fff4ef");
      else S("r" + i).setAttribute("fill", "transparent");
      if (p * 6 > i + .6 && S("s" + i).textContent === "Open") {
        const [l, bg, fg] = OUT[i]; S("s" + i).textContent = l; S("s" + i).setAttribute("fill", fg); S("sb" + i).setAttribute("fill", bg);
        S("o" + i).textContent = "✓ owner · ✓ email · ✓ thread"; S("o" + i).setAttribute("fill", "#15803d");
      }
    });
    raf = requestAnimationFrame(tick);
  };
  onView(scr, v => { if (v && !on && !reduce) { on = true; t0 = 0; raf = requestAnimationFrame(tick); } if (!v) { on = false; cancelAnimationFrame(raf); } }, 0.2);
  $$(".seg button").forEach(b => b.addEventListener("click", () => {
    const real = b.dataset.v === "real";
    $$(".seg button").forEach(x => x.setAttribute("aria-pressed", x === b));
    scr.classList.toggle("real", real);
    if (real) { vid.preload = "auto"; vid.play().catch(() => {}); } else vid.pause();
  }));
}

/* ---------- P2: dashboard suite (recreated, fictional) ---------- */
{
  const PAGES = ["GR/IR summary", "GR/IR detailed", "Interim", "Account maintenance", "Duties", "Freight", "Payment blocks", "Logistics", "Employees", "Trade · Entity A", "Advances · Entity A", "Advance detail · Entity A", "Trade · Entity B", "Advances · Entity B"];
  const tabs = $("#tabs"), svg = $("#dashSvg");
  tabs.innerHTML = PAGES.map((p, i) => `<button type="button" role="tab" id="tab${i}" aria-selected="${!i}" aria-controls="dashSvg">${esc(p)}</button>`).join("");
  const BK = ["0-30", "31-60", "61-90", "91-120", "121-180", "181-365", "365+"];
  const RG = [["Region A", "#2f5bea"], ["Region B", "#13246b"], ["Region C", "#ff7a45"], ["Region D", "#8b5cf6"]];
  const MO = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const F = 'font-family="Inter Tight,sans-serif"';
  const render = i => {
    const r = rng(1000 + i * 7919), name = PAGES[i];
    const scale = [9e6, 7e6, 6e7, 2e7, 9e6, 2e6, 5e6, 2e6, 4e3, 9e7, 3e6, 7e5, 4e7, 7e6][i];
    const items = Math.round((i === 8 ? 60 : 400) + r() * (i === 8 ? 60 : 12000));
    const open = Math.round(items * (.2 + r() * .5)), cleared = items - open;
    const val = scale * (.6 + r() * .6), openV = val * (.3 + r() * .4);
    const aged = (8 + r() * 20).toFixed(1);
    let h = `<rect width="960" height="600" fill="#eef0f3"/><rect width="960" height="58" fill="#15171c"/>
    <rect x="18" y="16" width="26" height="26" rx="6" fill="#ff5a36"/><text x="31" y="34" text-anchor="middle" font-size="12" font-weight="900" fill="#15171c" ${F}>FO</text>
    <text x="56" y="37" font-size="20" font-weight="700" fill="#fff" ${F}>${esc(name)}</text>`;
    ["Month", "Region", "Business", "Reconciler"].forEach((s, k) => { const x = 560 + k * 98; h += `<text x="${x}" y="20" font-size="9" fill="#9aa0aa" ${F}>${s}</text><rect x="${x}" y="25" width="90" height="20" rx="3" fill="#fff"/><text x="${x + 6}" y="39" font-size="10" fill="#333" ${F}>All</text><path d="M${x + 78} 33 l4 4 l4 -4" stroke="#666" fill="none"/>`; });
    const K = [["Total items", fmt(items), "Value " + fmt(val)], ["Open exposure", fmt(open), "USD " + fmt(openV)], ["Cleared", fmt(cleared), "USD " + fmt(val - openV)], ["Aged 90+ days", aged + "%", "of open value"]];
    K.forEach(([a, b, c], k) => { const x = 18 + k * 236; h += `<rect x="${x}" y="72" width="224" height="96" rx="8" fill="#fff"/><rect x="${x}" y="72" width="224" height="3" rx="1.5" fill="${k === 1 ? "#ff5a36" : "#d9dce2"}"/><text x="${x + 16}" y="98" font-size="11" fill="#6b7280" font-weight="600" ${F}>${a}</text><text x="${x + 16}" y="138" font-size="32" font-weight="800" fill="#111827" ${F}>${b}</text><text x="${x + 16}" y="157" font-size="10.5" fill="#6b7280" ${F}>${c}</text>`; });
    // ageing bars
    h += `<rect x="18" y="182" width="520" height="400" rx="8" fill="#fff"/><text x="34" y="208" font-size="13" font-weight="700" fill="#111827" ${F}>Open exposure by ageing bucket</text>`;
    const bars = BK.map((_, k) => Math.max(.04, Math.pow(.62, k) * (.6 + r() * .8)));
    const mx = Math.max(...bars);
    bars.forEach((v, k) => { const bw = 52, x = 46 + k * 68, hgt = 300 * v / mx, y = 548 - hgt; h += `<rect x="${x}" y="${y.toFixed(1)}" width="${bw}" height="${hgt.toFixed(1)}" rx="4" fill="${k > 2 ? "#ff7a45" : "#2f5bea"}"/><text x="${x + bw / 2}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="10" fill="#374151" font-weight="700" ${F}>${fmt(openV * v / bars.reduce((a, b) => a + b))}</text><text x="${x + bw / 2}" y="566" text-anchor="middle" font-size="10" fill="#6b7280" ${F}>${BK[k]}</text>`; });
    h += `<line x1="40" y1="548" x2="520" y2="548" stroke="#e5e7eb"/>`;
    // donut
    h += `<rect x="550" y="182" width="392" height="190" rx="8" fill="#fff"/><text x="566" y="208" font-size="13" font-weight="700" fill="#111827" ${F}>Open items by region</text>`;
    let sh = RG.map(() => .1 + r()), tot = sh.reduce((a, b) => a + b), ang = -Math.PI / 2;
    const cx = 650, cy = 292, R = 62, ri = 40;
    sh.forEach((s, k) => { const a2 = ang + 2 * Math.PI * s / tot, lg = a2 - ang > Math.PI ? 1 : 0;
      const p = (a, rr) => `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
      h += `<path d="M${p(ang, R)} A${R} ${R} 0 ${lg} 1 ${p(a2, R)} L${p(a2, ri)} A${ri} ${ri} 0 ${lg} 0 ${p(ang, ri)} Z" fill="${RG[k][1]}"/>`; ang = a2; });
    h += `<text x="${cx}" y="${cy + 6}" text-anchor="middle" font-size="16" font-weight="800" fill="#111827" ${F}>${fmt(open)}</text>`;
    RG.forEach(([n, c], k) => h += `<rect x="744" y="${242 + k * 24}" width="10" height="10" rx="2" fill="${c}"/><text x="762" y="${251 + k * 24}" font-size="11" fill="#374151" ${F}>${n}</text><text x="926" y="${251 + k * 24}" text-anchor="end" font-size="11" font-weight="700" fill="#111827" ${F}>${Math.round(100 * sh[k] / tot)}%</text>`);
    // trend
    h += `<rect x="550" y="384" width="392" height="198" rx="8" fill="#fff"/><text x="566" y="410" font-size="13" font-weight="700" fill="#111827" ${F}>New vs cleared by month</text>`;
    const nw = MO.map(() => .3 + r() * .7), cl = MO.map((_, k) => nw[k] * (.7 + r() * .5)), m2 = Math.max(...nw, ...cl);
    MO.forEach((m, k) => { const x = 580 + k * 58, b = 556; const h1 = 110 * nw[k] / m2, h2 = 110 * cl[k] / m2;
      h += `<rect x="${x}" y="${(b - h1).toFixed(1)}" width="18" height="${h1.toFixed(1)}" rx="2" fill="#2f5bea"/><rect x="${x + 20}" y="${(b - h2).toFixed(1)}" width="18" height="${h2.toFixed(1)}" rx="2" fill="#13246b"/><text x="${x + 19}" y="572" text-anchor="middle" font-size="10" fill="#6b7280" ${F}>${m}</text>`; });
    h += `<rect x="770" y="398" width="9" height="9" fill="#2f5bea"/><text x="783" y="406" font-size="10" fill="#374151" ${F}>New</text><rect x="820" y="398" width="9" height="9" fill="#13246b"/><text x="833" y="406" font-size="10" fill="#374151" ${F}>Cleared</text>`;
    h += `<text x="942" y="596" text-anchor="end" font-size="9" fill="#9aa0aa" ${F}>Fictional sample data</text>`;
    svg.innerHTML = h;
  };
  const select = i => { $$("button", tabs).forEach((b, k) => b.setAttribute("aria-selected", k === i)); render(i); };
  tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) select($$("button", tabs).indexOf(b)); });
  tabs.addEventListener("keydown", e => { if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return; const bs = $$("button", tabs), i = bs.findIndex(b => b.getAttribute("aria-selected") === "true"), n = (i + (e.key === "ArrowRight" ? 1 : -1) + bs.length) % bs.length; select(n); bs[n].focus(); bs[n].scrollIntoView({ block: "nearest", inline: "nearest" }); });
  render(0);
}

/* ---------- P3: comment standard ---------- */
$("#std").innerHTML = `<div class="col"><h4>Before · free text</h4>
  <div class="messy" style="--r:-1.5deg">sent mail again, no reply yet??</div>
  <div class="messy" style="--r:1deg">pls check w buyer, GR pending i think</div>
  <div class="messy" style="--r:-.6deg">inv awaited. f/u next wk</div>
</div>
  <div class="arrow" aria-hidden="true">→</div>
  <div class="col"><h4>After · structured</h4>
  <div class="clean"><b>Reason</b><span>Awaiting invoice</span><b>Root cause</b><span>Supplier not invoiced after goods receipt</span><b>Action</b><span>Reminder 2 sent · escalate day 10</span></div>
  <div class="clean"><b>Reason</b><span>Awaiting GR</span><b>Root cause</b><span>Receipt not posted by requester</span><b>Action</b><span>Owner notified · due Fri</span></div></div>`;


/* ---------- P4: employee reconciliation macro (recreated, fictional) ---------- */
{
  const F = 'font-family="Inter Tight,sans-serif"', M = 'font-family="JetBrains Mono,monospace"';
  const STEPS = [["Extract", "SAP GUI · read only", 1], ["Enrich", "cost centre · manager", 1], ["Age", "7 buckets · working days", 1], ["Output", "sheet + log + PDF", 0]];
  const ROWS = [["EMP-1042", "Employee 12", "Debit balance", 47, "384.20"], ["EMP-1077", "Employee 31", "Travel advance", 118, "1,240.00"], ["EMP-1103", "Employee 08", "Credit balance", 22, "-96.50"], ["EMP-1131", "Employee 44", "Debit balance", 203, "612.75"], ["EMP-1158", "Employee 19", "Relocation", 64, "2,050.00"], ["EMP-1190", "Employee 27", "Debit balance", 9, "75.10"]];
  let h = `<rect width="960" height="600" fill="#f4f5f7"/><rect width="960" height="34" fill="#1f2a24"/><circle cx="18" cy="17" r="5" fill="#ff5f57"/><circle cx="34" cy="17" r="5" fill="#febc2e"/><circle cx="50" cy="17" r="5" fill="#28c840"/>
  <text x="480" y="22" text-anchor="middle" fill="#cfe" font-size="12" ${F}>EmployeeRecon.xlsm · run 14</text>
  <rect x="20" y="52" width="250" height="528" rx="8" fill="#fff" stroke="#e3e4e8"/><text x="36" y="80" font-size="12" font-weight="800" fill="#1f2a24" ${F}>RUN STEPS</text>`;
  STEPS.forEach(([a, b, ok], i) => { const y = 100 + i * 92; h += `<circle cx="48" cy="${y + 16}" r="14" fill="${ok ? "#e7f8ef" : "#fff1ec"}" stroke="${ok ? "#16a34a" : "#ff3d2e"}"/><text x="48" y="${y + 21}" text-anchor="middle" font-size="13" font-weight="800" fill="${ok ? "#16a34a" : "#ff3d2e"}" ${F}>${ok ? "✓" : i + 1}</text><text x="74" y="${y + 13}" font-size="14" font-weight="700" fill="#111" ${F}>${a}</text><text x="74" y="${y + 31}" font-size="11" fill="#777" ${F}>${b}</text>${i < 3 ? `<line x1="48" y1="${y + 32}" x2="48" y2="${y + 90}" stroke="#d9dbe0" stroke-width="2"/>` : ""}`; });
  h += `<rect x="36" y="480" width="218" height="8" rx="4" fill="#e6e7ea"/><rect x="36" y="480" width="150" height="8" rx="4" fill="#ff3d2e"><animate attributeName="width" values="20;218;218" dur="4s" repeatCount="indefinite"/></rect><text x="36" y="510" font-size="11" fill="#666" ${F}>Writing output · 412 lines aged</text><text x="36" y="530" font-size="11" fill="#16a34a" ${F}>0 errors · log saved</text>`;
  h += `<rect x="286" y="52" width="654" height="300" rx="8" fill="#fff" stroke="#e3e4e8"/><text x="302" y="80" font-size="12" font-weight="800" fill="#1f2a24" ${F}>AGED OPEN ITEMS</text>`;
  ["Doc", "Employee", "Type", "Age", "Amount"].forEach((c, i) => h += `<text x="${[302, 400, 520, 700, 840][i]}" y="104" font-size="10.5" font-weight="700" fill="#888" ${F}>${c}</text>`);
  ROWS.forEach(([d, e, t, a, v], i) => { const y = 114 + i * 36; h += `<rect x="292" y="${y}" width="642" height="34" fill="${i % 2 ? "#fff" : "#f7f8fa"}"/><text x="302" y="${y + 22}" font-size="11.5" fill="#555" ${M}>${d}</text><text x="400" y="${y + 22}" font-size="12" fill="#222" ${F}>${e}</text><text x="520" y="${y + 22}" font-size="12" fill="#444" ${F}>${t}</text><rect x="700" y="${y + 9}" width="${Math.min(110, a * .5)}" height="14" rx="3" fill="${a > 90 ? "#ff7a45" : "#2f5bea"}"/><text x="${706 + Math.min(110, a * .5)}" y="${y + 21}" font-size="10.5" fill="#333" ${F}>${a}d</text><text x="924" y="${y + 22}" text-anchor="end" font-size="12" fill="#111" font-weight="600" ${M}>$${v}</text>`; });
  h += `<rect x="286" y="366" width="654" height="214" rx="8" fill="#fff" stroke="#e3e4e8"/><text x="302" y="394" font-size="12" font-weight="800" fill="#1f2a24" ${F}>AGEING BUCKETS</text>`;
  [62, 48, 31, 22, 14, 9, 5].forEach((v, i) => { const x = 316 + i * 88, hh = v * 2.4; h += `<rect x="${x}" y="${552 - hh}" width="56" height="${hh}" rx="4" fill="${i > 2 ? "#ff7a45" : "#2f5bea"}"/><text x="${x + 28}" y="${546 - hh}" text-anchor="middle" font-size="11" font-weight="700" fill="#333" ${F}>${v}</text><text x="${x + 28}" y="570" text-anchor="middle" font-size="10" fill="#777" ${F}>${["0-30", "31-60", "61-90", "91-120", "121-180", "181-365", "365+"][i]}</text>`; });
  $("#empSvg").innerHTML = h;
}

/* ---------- P5: email follow-up engine (recreated, fictional) ---------- */
{
  const F = 'font-family="Inter Tight,sans-serif"';
  const TH = [["Northwind Polymers", "L-0412 · open 63 days", "Reminder 2", "#c2410c", "#fff1e6"], ["Kestrel Logistics", "L-0419 · GR pending", "Drafted", "#1d4ed8", "#dbeafe"], ["Halden Chemicals", "L-0440 · 132 days", "Escalated", "#b91c1c", "#fde2dd"], ["Meridian Tooling", "L-0454 · invoice due", "Reminder 1", "#c2410c", "#fff1e6"], ["Tidewater Supply", "L-0468 · resolved", "Closed", "#15803d", "#dcfce7"], ["Lumen Instruments", "L-0475 · thread found", "Reply on thread", "#6d28d9", "#ede9fe"]];
  let h = `<rect width="960" height="600" fill="#f4f5f7"/><rect width="960" height="34" fill="#0f2a4a"/><text x="480" y="22" text-anchor="middle" fill="#dbe8ff" font-size="12" ${F}>Follow-up Engine · Outlook</text>
  <rect y="34" width="170" height="566" fill="#eceef2"/>`;
  ["Inbox", "Drafts · 6", "Sent", "Follow-ups", "Escalations", "Log"].forEach((t, i) => h += `<rect x="8" y="${50 + i * 34}" width="154" height="28" rx="6" fill="${i === 3 ? "#dbe4f5" : "transparent"}"/><text x="20" y="${69 + i * 34}" font-size="12.5" fill="#333" font-weight="${i === 3 ? 700 : 400}" ${F}>${t}</text>`);
  h += `<rect x="170" y="34" width="330" height="566" fill="#fff"/>`;
  TH.forEach(([s, sub, tag, fg, bg], i) => { const y = 34 + i * 76; h += `<rect x="170" y="${y}" width="330" height="76" fill="${i === 0 ? "#eef3ff" : "#fff"}"/><line x1="182" y1="${y + 76}" x2="488" y2="${y + 76}" stroke="#eceef2"/><text x="186" y="${y + 28}" font-size="13" font-weight="700" fill="#111" ${F}>${s}</text><text x="186" y="${y + 48}" font-size="11.5" fill="#666" ${F}>${sub}</text><rect x="${486 - tag.length * 6.6 - 14}" y="${y + 16}" width="${tag.length * 6.6 + 14}" height="20" rx="10" fill="${bg}"/><text x="${486 - (tag.length * 6.6 + 14) / 2}" y="${y + 30}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${fg}" ${F}>${tag}</text>`; });
  h += `<rect x="500" y="34" width="460" height="566" fill="#fbfbfc"/><text x="524" y="74" font-size="16" font-weight="800" fill="#111" ${F}>Open GR/IR item · Northwind Polymers</text><text x="524" y="96" font-size="11.5" fill="#666" ${F}>To: Buyer 07 · Draft · reply on existing thread</text>
  <rect x="524" y="112" width="140" height="22" rx="11" fill="#ede9fe"/><text x="594" y="127" text-anchor="middle" font-size="10.5" font-weight="700" fill="#6d28d9" ${F}>Thread found ✓</text><rect x="672" y="112" width="160" height="22" rx="11" fill="#fff1e6"/><text x="752" y="127" text-anchor="middle" font-size="10.5" font-weight="700" fill="#c2410c" ${F}>Next reminder: Thu</text>`;
  ["Hello,", "", "Following up on line L-0412 (Northwind Polymers), open for", "63 days. Goods were received but the invoice is not yet posted.", "", "Could you confirm the expected invoice date, or let us know", "if the receipt needs to be reversed?", "", "Thank you,", "Reconciliation team"].forEach((l, i) => h += `<text x="524" y="${170 + i * 24}" font-size="13" fill="#333" ${F}>${l}</text>`);
  h += `<rect x="524" y="420" width="412" height="1" fill="#e5e7eb"/><text x="524" y="446" font-size="11" fill="#888" ${F}>Rules applied: owner from SAP · recipient validated · working-day gap 3</text><rect x="524" y="470" width="118" height="34" rx="17" fill="#ff3d2e"/><text x="583" y="492" text-anchor="middle" font-size="12" font-weight="700" fill="#fff" ${F}>Send draft</text><rect x="652" y="470" width="110" height="34" rx="17" fill="#fff" stroke="#d1d5db"/><text x="707" y="492" text-anchor="middle" font-size="12" font-weight="600" fill="#333" ${F}>Hold</text>
  <text x="944" y="592" text-anchor="end" font-size="9" fill="#9aa0aa" ${F}>Fictional sample data</text>`;
  $("#mailSvg").innerHTML = h;
}

/* ---------- play: breakout with a destructible 5x7 bitmap font ---------- */
{
  const G = "A.###.#...##...#######...##...##...#|B####.#...##...#####.#...##...#####.|C.###.#...##....#....#....#...#.###.|D####.#...##...##...##...##...#####.|E######....#....####.#....#....#####|F######....#....####.#....#....#....|G.###.#...##....#.####...##...#.###.|H#...##...##...#######...##...##...#|I.###...#....#....#....#....#...###.|J..###...#....#....#....#.#..#..##..|K#...##..#.#.#..##...#.#..#..#.#...#|L#....#....#....#....#....#....#####|M#...###.###.#.##.#.##...##...##...#|N#...##...###..##.#.##..###...##...#|O.###.#...##...##...##...##...#.###.|P####.#...##...#####.#....#....#....|Q.###.#...##...##...##.#.##..#..##.#|R####.#...##...#####.#.#..#..#.#...#|S.#####....#.....###.....#....#####.|T#####..#....#....#....#....#....#..|U#...##...##...##...##...##...#.###.|V#...##...##...##...##...#.#.#...#..|W#...##...##...##.#.##.#.##.#.#.#.#.|X#...##...#.#.#...#...#.#.#...##...#|Y#...##...#.#.#...#....#....#....#..|Z#####....#...#...#...#...#....#####|0.###.#...##..###.#.###..##...#.###.|1..#...##....#....#....#....#...###.|2.###.#...#....#...#...#...#...#####|3####.....#....#.###.....#....#####.|4...#...##..#.#.#..#.#####...#....#.|5######....####.....#....##...#.###.|6.###.#....#....####.#...##...#.###.|7#####....#...#...#...#....#....#...|8.###.#...##...#.###.#...##...#.###.|9.###.#...##...#.####....#....#.###.|!..#....#....#....#....#.........#..|.................................#..|'..#....#...........................|-...............#####...............|&.##..#..#.#.#...#...#.#.##..#..##.#|?.###.#...#....#...#...#.........#..|/....#...#....#...#...#....#...#....";
  const FONT = {}; G.split("|").forEach(s => { const k = s[0], b = s.slice(1).padEnd(35, "."); FONT[k] = Array.from({ length: 7 }, (_, r) => b.slice(r * 5, r * 5 + 5)); });
  const c = $("#game"), g = c.getContext("2d"), btn = $("#playBtn"), modeEl = $("#mode"), leftEl = $("#left"), ballsEl = $("#balls"), i1 = $("#l1"), i2 = $("#l2");
  let LINES = ["CLEAR THE", "BACKLOG"], ending = false, W, H, cell, ox, oy, grid, cols, rows, left = 0, ball, pad = {}, auto = true, lives = 3, on = false, raf = 0, msg = "", aim = null;
  const keys = { l: false, r: false };
  const clean = s => [...String(s).toUpperCase()].filter(ch => ch === " " || FONT[ch]).join("").slice(0, 12);
  const layout = () => {
    const d = Math.min(2, devicePixelRatio || 1); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
    cols = Math.max(1, ...LINES.map(l => l.length)) * 6 - 1; rows = LINES.length * 8 - 1;
    cell = Math.max(3, Math.floor(Math.min(W * .9 / cols, H * .55 / rows))); ox = Math.round((W - cols * cell) / 2); oy = Math.round(H * .06);
    pad.w = Math.max(70, W * .11); pad.h = Math.max(6, Math.min(10, cell * .55)); pad.y = H - 24; pad.x = pad.x ?? W / 2;
  };
  const build = () => {
    grid = Array.from({ length: rows }, () => new Array(cols).fill(0)); left = 0;
    LINES.forEach((ln, li) => { const off = Math.floor((cols - (ln.length * 6 - 1)) / 2);
      [...ln].forEach((ch, ci) => { const gl = FONT[ch]; if (!gl) return; gl.forEach((r, ry) => [...r].forEach((v, rx) => { if (v === "#") { grid[li * 8 + ry][off + ci * 6 + rx] = 1; left++; } })); }); });
  };
  const reset = () => { layout(); build(); lives = 3; msg = ""; ending = false; serve(); hud(); };
  const serve = () => { const sp = Math.max(4, W / 200); ball = { x: pad.x, y: pad.y - 14, vx: sp * (Math.random() < .5 ? -.7 : .7), vy: -sp * .75, r: Math.max(4, Math.min(7, cell * .4)) }; };
  const hud = () => { leftEl.textContent = Math.max(0, left); ballsEl.innerHTML = `BALLS <i>${"●".repeat(Math.max(0, lives))}${"○".repeat(Math.max(0, 3 - lives))}</i>`; modeEl.textContent = auto ? "Auto-play demo" : "You're playing · mouse, touch or ← →"; btn.textContent = auto ? "Click or move to play" : "Restart"; };
  const hitCell = (px, py) => { const cx = Math.floor((px - ox) / cell), cy = Math.floor((py - oy) / cell); if (cy < 0 || cy >= rows || cx < 0 || cx >= cols || !grid[cy][cx]) return false; grid[cy][cx] = 0; left--; hud(); return true; };
  const step = () => {
    if (auto) pad.x += ((ball.x + Math.sin(ball.y * .05) * pad.w * .3) - pad.x) * .14;
    else if (aim !== null) pad.x += (aim - pad.x) * .35;
    if (keys.l) pad.x -= W / 70; if (keys.r) pad.x += W / 70;
    pad.x = clamp(pad.x, pad.w / 2, W - pad.w / 2);
    for (let s = 0; s < 3; s++) {
      ball.x += ball.vx / 3; if (hitCell(ball.x + Math.sign(ball.vx) * ball.r, ball.y)) ball.vx *= -1;
      ball.y += ball.vy / 3; if (hitCell(ball.x, ball.y + Math.sign(ball.vy) * ball.r)) ball.vy *= -1;
      if (ball.x < ball.r || ball.x > W - ball.r) { ball.vx *= -1; ball.x = clamp(ball.x, ball.r, W - ball.r); }
      if (ball.y < ball.r) ball.vy = Math.abs(ball.vy);
      if (ball.vy > 0 && ball.y + ball.r >= pad.y && ball.y < pad.y + pad.h && Math.abs(ball.x - pad.x) < pad.w / 2 + ball.r) {
        const hit = (ball.x - pad.x) / (pad.w / 2), sp = Math.hypot(ball.vx, ball.vy); ball.vx = sp * hit * .8; ball.vy = -Math.sqrt(Math.max(1, sp * sp - ball.vx * ball.vx)); ball.y = pad.y - ball.r; }
    }
    if (ball.y > H + 20) { if (auto) serve(); else { lives--; hud(); if (lives <= 0) { msg = "Out of balls · open items left: " + left; auto = true; setTimeout(reset, 1800); } else serve(); } }
    if (left === 0 && !ending) { ending = true; msg = "Backlog cleared · 0 open items"; setTimeout(() => { auto = true; reset(); }, 2200); }
  };
  const draw = () => {
    g.clearRect(0, 0, W, H);
    const s = Math.max(2, cell - Math.max(1, Math.round(cell * .18)));
    g.fillStyle = "#eceef3";
    for (let yy = 0; yy < rows; yy++) for (let xx = 0; xx < cols; xx++) if (grid[yy][xx]) g.fillRect(ox + xx * cell, oy + yy * cell, s, s);
    g.fillStyle = "#ff3d2e"; g.shadowColor = "#ff3d2e"; g.shadowBlur = 16;
    g.beginPath(); g.roundRect ? g.roundRect(pad.x - pad.w / 2, pad.y, pad.w, pad.h, pad.h / 2) : g.rect(pad.x - pad.w / 2, pad.y, pad.w, pad.h); g.fill();
    g.beginPath(); g.arc(ball.x, ball.y, ball.r, 0, 7); g.fill(); g.shadowBlur = 0;
    if (msg) { g.fillStyle = "#fff"; g.font = `700 ${Math.max(14, W / 52)}px Outfit, sans-serif`; g.textAlign = "center"; g.fillText(msg, W / 2, H * .8); }
  };
  const loop = () => { if (!on) return; step(); draw(); raf = requestAnimationFrame(loop); };
  const play = () => { auto = false; aim = null; reset(); auto = false; hud(); };
  btn.addEventListener("click", play);
  c.addEventListener("pointerdown", () => { if (auto) play(); });
  c.addEventListener("pointermove", e => { const r = c.getBoundingClientRect(); if (auto && e.pointerType === "mouse" && Math.abs(e.movementX) > 3) play(); aim = e.clientX - r.left; });
  addEventListener("keydown", e => { if (!on || auto || e.target.tagName === "INPUT") return; if (e.key === "ArrowLeft") { keys.l = true; e.preventDefault(); } if (e.key === "ArrowRight") { keys.r = true; e.preventDefault(); } });
  addEventListener("keyup", e => { if (e.key === "ArrowLeft") keys.l = false; if (e.key === "ArrowRight") keys.r = false; });
  $("#edit").addEventListener("submit", e => { e.preventDefault(); const a = clean(i1.value), b = clean(i2.value); LINES = [a, b].filter(Boolean); if (!LINES.length) LINES = ["CLEAR THE", "BACKLOG"]; i1.value = a; i2.value = b; auto = true; reset(); });
  $("#resetTxt").addEventListener("click", () => { i1.value = "CLEAR THE"; i2.value = "BACKLOG"; LINES = ["CLEAR THE", "BACKLOG"]; auto = true; reset(); });
  new ResizeObserver(() => { const had = !!grid; layout(); if (!had) reset(); draw(); }).observe(c);
  onView(c, v => { if (v && !on && !reduce) { on = true; raf = requestAnimationFrame(loop); } if (!v) { on = false; cancelAnimationFrame(raf); } }, 0.1);
}

/* ---------- lab: simulator ---------- */
{
  const Q = [
    ["L-0412", "Northwind Polymers", "Buyer 07", 63, 12480], ["L-0419", "Kestrel Logistics", "Buyer 02", 41, 3215], ["L-0426", "Bluefin Coatings", "", 97, 48900, "owner"],
    ["L-0433", "Arcadia Freight", "Buyer 11", 18, 760], ["L-0440", "Halden Chemicals", "Buyer 04", 132, 22150, "", "thread"], ["L-0447", "Orion Packaging", "Buyer 09", 55, 9870, "email"],
    ["L-0454", "Meridian Tooling", "Buyer 03", 74, 15400], ["L-0461", "Sable Industrial", "Buyer 06", 88, 6230, "amount"], ["L-0468", "Tidewater Supply", "Buyer 01", 36, 2980], ["L-0475", "Lumen Instruments", "Buyer 12", 109, 31060, "", "thread"],
  ];
  const body = $("#qbody"), log = $("#log"), pipe = $$("#pipe div"), btn = $("#runBtn"), brk = $("#breakIt"), send = $("#sendMode");
  const cnt = { cDone: 0, cDraft: 0, cSent: 0, cExc: 0 };
  const paint = () => Object.entries(cnt).forEach(([k, v]) => { const el = $("#" + k); el.textContent = v ? v : "—"; el.classList.toggle("z", !v); });
  const row = (q, i) => `<tr id="q${i}"><td class="mono">${q[0]}</td><td>${esc(q[1])}</td><td class="hide-s">${q[2] || "<span class='mut'>?</span>"}</td><td>${q[3]}d</td><td class="num">$${q[4].toLocaleString("en-US")}</td><td><span class="st" id="st${i}">Open</span></td></tr>`;
  const resetQ = () => { body.innerHTML = Q.map(row).join(""); log.innerHTML = ""; Object.keys(cnt).forEach(k => cnt[k] = 0); paint(); pipe.forEach(p => p.classList.remove("on")); };
  resetQ();
  let clock = 0;
  const L = (s, cls = "") => { clock++; const t = `09:${String(14 + (clock / 60 | 0)).padStart(2, "0")}:${String(clock % 60).padStart(2, "0")}`; log.insertAdjacentHTML("beforeend", `<span class="${cls}">${t}  ${esc(s)}</span>\n`); log.scrollTop = log.scrollHeight; };
  const wait = ms => new Promise(r => setTimeout(r, reduce ? 0 : ms));
  const stage = k => pipe.forEach((p, j) => p.classList.toggle("on", j === k));
  const setSt = (i, txt, cls) => { const s = $("#st" + i); s.textContent = txt; s.className = "st " + cls; };
  let running = false;
  const runBot = async () => {
    if (running) return; running = true; btn.disabled = true; btn.textContent = "Running…"; resetQ(); clock = 0;
    const broken = brk.checked, live = send.checked;
    stage(0); L(`Config loaded · mode=${live ? "SEND" : "DRAFT"} · reminder gap 3 working days`, "a"); await wait(400);
    for (let i = 0; i < Q.length; i++) {
      const [id, sup, own, age, amt, trap, thread] = Q[i], tr = $("#q" + i);
      tr.classList.add("act"); setSt(i, "Running", "run");
      stage(1); L(`${id} SAP lookup (read only) · PO context found`); await wait(260);
      stage(2); await wait(220);
      if (age < 30) { L(`${id} age ${age}d below threshold · skipped, logged`); setSt(i, "Skipped", ""); }
      else if (broken && trap) {
        const why = { owner: "no owner returned from SAP", email: "recipient address failed validation", amount: "amount differs from SAP by $40" }[trap];
        L(`${id} STOP · ${why} · drafted for human review`, "e"); setSt(i, "Stopped", "exc"); cnt.cExc++; stage(4);
      } else {
        stage(3); await wait(220);
        if (thread) { L(`${id} existing thread found · reply on thread (reminder 2), no duplicate mail`); }
        if (live) { L(`${id} sent to ${own || "Buyer 05"} · ${sup}`, "g"); setSt(i, thread ? "Reminder sent" : "Sent", "ok"); cnt.cSent++; }
        else { L(`${id} draft created for ${own || "Buyer 05"} · ${sup}`, "g"); setSt(i, thread ? "Reminder drafted" : "Drafted", "draft"); cnt.cDraft++; }
        stage(4);
      }
      cnt.cDone++; paint(); await wait(200); tr.classList.remove("act");
    }
    L(`Run complete · ${cnt.cDone} lines · ${cnt.cExc} stopped for review · evidence log saved`, "a");
    stage(-1); running = false; btn.disabled = false; btn.textContent = "↻ Run again";
  };
  btn.addEventListener("click", runBot);
  let auto = false; onView($(".sim"), v => { if (v && !auto) { auto = true; setTimeout(runBot, 500); } }, .35);
}

/* ---------- journey progress ---------- */
{
  const tl = $("#tl"), arts = $$("article", tl);
  const upd = () => { const r = tl.getBoundingClientRect(), p = clamp((innerHeight * .6 - r.top) / r.height); tl.style.setProperty("--tp", (p * 100).toFixed(1) + "%");
    arts.forEach(a => a.classList.toggle("seen", a.getBoundingClientRect().top < innerHeight * .6)); };
  addEventListener("scroll", upd, { passive: true }); upd();
}

/* ---------- ambient sound (generated live, off by default) ---------- */
{
  const b = $("#snd"); let ctx = null, master = null, timer = 0;
  const CH = [[220, 261.63, 329.63, 392], [174.61, 220, 261.63, 329.63], [196, 246.94, 293.66, 392], [164.81, 207.65, 246.94, 329.63]];
  const chord = k => {
    const t = ctx.currentTime;
    CH[k % CH.length].forEach((f, i) => [0, 3].forEach(det => {
      const o = ctx.createOscillator(), gn = ctx.createGain();
      o.type = i ? "sine" : "triangle"; o.frequency.value = f / (i ? 1 : 2); o.detune.value = det + i * 2;
      gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(.05 / (i + 1), t + 2.5); gn.gain.linearRampToValueAtTime(0, t + 8.5);
      o.connect(gn).connect(master); o.start(t); o.stop(t + 9);
    }));
  };
  b.addEventListener("click", async () => {
    const on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", on);
    try {
      if (on) {
        if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); master = ctx.createGain(); const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 1400; master.connect(lp).connect(ctx.destination); }
        await ctx.resume(); master.gain.setTargetAtTime(.7, ctx.currentTime, .5);
        let k = 0; chord(k++); timer = setInterval(() => chord(k++), 7000);
      } else { clearInterval(timer); if (master) master.gain.setTargetAtTime(0, ctx.currentTime, .4); }
    } catch { b.setAttribute("aria-pressed", "false"); }
  });
}
}
