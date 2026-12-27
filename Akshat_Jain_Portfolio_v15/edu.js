/* ================= EDUCATION + CAPSTONE + RECOGNITION (edu.js) ================= */
/* recognition: sparks around the medal */
(() => {
  const a = document.getElementById("rcAward"); if (!a) return;
  const m = a.querySelector(".rc-medal");
  for (let i = 0; i < 14; i++) { const s = document.createElement("i"), ang = i / 14 * Math.PI * 2, r = 95 + (i % 3) * 18;
    s.className = "rc-spark"; s.style.left = "50%"; s.style.top = "50%"; s.style.setProperty("--dx", (Math.cos(ang) * r).toFixed(0) + "px"); s.style.setProperty("--dy", (Math.sin(ang) * r).toFixed(0) + "px");
    s.style.animationDelay = (i * .19).toFixed(2) + "s"; m.appendChild(s); }
})();
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sec = $("#education"); if (!sec) return;
  const NS = "http://www.w3.org/2000/svg";

  /* ---- college photo: use assets/img/college.jpg if it exists, else keep the line drawing ---- */
  const campus = $("#edCampus");
  const photo = new Image();
  photo.alt = "St. Joseph's Degree and PG College, Hyderabad";
  photo.onload = () => { campus.prepend(photo); campus.classList.add("has-photo"); };
  photo.src = "assets/img/college.jpg";

  /* ---- line drawing of a college building (draws itself in, windows glow) ---- */
  const draw = $("#edDraw");
  const L = [], W = [];
  const ln = (d, th) => L.push(`<path class="ln${th ? " th" : ""}" d="${d}"/>`);
  // ground, steps
  ln("M10 372H590"); ln("M232 372v-8h136v8M244 364v-8h112v8", 1);
  // wings
  ln("M40 372V200h182v172M378 372V200h182v172");
  ln("M32 200h198M370 200h198"); ln("M36 192h190M374 192h190", 1);
  // central block
  ln("M222 372V150h156v222"); ln("M212 150h176L300 92z");
  ln("M300 92V60M288 60h24v-30h-24z"); ln("M300 30l-14 -12h28z", 1);
  ln("M300 132m-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0"); ln("M300 132v-8M300 132l6 4", 1);
  // grand arch door
  ln("M270 372V300a30 30 0 0 1 60 0v72"); ln("M282 372V304a18 18 0 0 1 36 0v68", 1);
  // columns
  [236, 252, 348, 364].forEach(x => ln(`M${x} 364V170`, 1));
  ln("M222 170h156", 1);
  // wing windows: arched, two floors
  [[58, 214], [398, 554]].forEach(([a, b]) => {
    for (let x = a; x <= b - 18; x += 30) {
      [228, 300].forEach(y => { ln(`M${x} ${y + 44}V${y + 10}a9 9 0 0 1 18 0v34z`, 1); W.push(`<rect class="win" x="${x + 2}" y="${y + 8}" width="14" height="34" rx="7"/>`); });
    }
  });
  // trees
  [[18, 372], [582, 372]].forEach(([x, y]) => { ln(`M${x} ${y}v-40`, 1); ln(`M${x} ${y - 40}m-16 0a16 22 0 1 0 32 0a16 22 0 1 0 -32 0`, 1); });
  draw.innerHTML = W.join("") + L.join("");
  draw.querySelectorAll(".ln").forEach(p => { try { p.style.setProperty("--len", Math.ceil(p.getTotalLength()) + 2); } catch (e) {} });

  /* ---- CGPA ring and counter ---- */
  const fill = $("#edFill"), num = $("#edCgpa"), C = 2 * Math.PI * 47, CG = 9.14;
  fill.style.strokeDasharray = C; fill.style.strokeDashoffset = reduce ? C * (1 - CG / 10) : C;
  let ringDone = reduce;
  const runRing = () => {
    if (ringDone) return; ringDone = true;
    fill.style.strokeDashoffset = C * (1 - CG / 10);
    let t0; const f = t => { t0 ??= t; const p = Math.min((t - t0) / 2200, 1), e = 1 - Math.pow(1 - p, 3); num.textContent = (CG * e).toFixed(2); if (p < 1) requestAnimationFrame(f); };
    num.textContent = "0.00"; requestAnimationFrame(f);
  };
  const deg = $("#edDeg");
  new IntersectionObserver((es, io) => es.forEach(e => { if (e.isIntersecting) { runRing(); io.disconnect(); } }), { threshold: .6 }).observe($(".ed-ring", deg));
  new IntersectionObserver((es, io) => es.forEach(e => { if (e.isIntersecting) { deg.classList.add("in"); io.disconnect(); } }), { threshold: .6 }).observe($(".ed-years", deg));

  /* ---- capstone screen: tabs over dashboard pages and a live trend chart ---- */
  const P = "assets/img/capstone/";
  const TABS = [
    ["Order trend", null],
    ["Logistics", P + "pbi-logistics-1.webp", "Power BI · Logistics and delivery performance"],
    ["Delivery", P + "pbi-logistics-2.webp", "Power BI · Delivery and freight by shipment mode"],
    ["Customers", P + "pbi-customers-1.webp", "Power BI · Customer analysis"],
    ["Customer map", P + "pbi-customers-map.webp", "Power BI · Regional spread of customers"],
    ["Predictive", P + "pbi-predictive-1.webp", "Power BI · Predictive sales insights"],
    ["Vendors", P + "pbi-predictive-2.webp", "Power BI · Sales by country and vendor"],
    ["Python · Countries", P + "py-sales-by-country.webp", "Python · Total sales by country"],
    ["Python · Vendors", P + "py-top-vendors.webp", "Python · Top 10 vendors by revenue"],
    ["Python · Modes", P + "py-shipment-mode.webp", "Python · Yearly shipments by mode"]
  ];
  const scr = $("#edScreen"), tabs = $("#edTabs"), trend = $("#edTrend");
  const layers = TABS.map(([, src, cap]) => {
    if (!src) return trend;
    const im = document.createElement("img"); im.src = src; im.alt = cap; im.loading = "lazy"; im.decoding = "async"; scr.insertBefore(im, $(".ed-zoom", scr)); return im;
  });
  tabs.innerHTML = TABS.map(([t], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-i="${i}">${t}</button>`).join("");
  let cur = 0;
  const show = i => { cur = i; layers.forEach((l, k) => l.classList.toggle("on", k === i)); tabs.querySelectorAll("button").forEach((b, k) => b.setAttribute("aria-selected", k === i));
    $(".ed-zoom", scr).style.display = i === 0 ? "none" : ""; };
  tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (b) { show(+b.dataset.i); stopAuto(); } });

  // auto-advance until the visitor picks a tab
  let timer = null, picked = false;
  const stopAuto = () => { picked = true; clearInterval(timer); timer = null; };
  new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting && !timer && !picked && !reduce) timer = setInterval(() => show((cur + 1) % 7), 3800);
    if (!e.isIntersecting && timer) { clearInterval(timer); timer = null; }
  }), { threshold: .4 }).observe(scr);

  // trend chart (real monthly order counts from the project dataset)
  const ORD = [3,2,2,1,1,4,7,4,12,5,10,13,15,32,41,55,38,41,34,63,51,48,42,34,106,50,62,79,50,48,63,89,92,65,69,31,58,35,120,60,75,105,60,48,40,51,23,36,2,2];
  const MA = [3,2.5,2.3,1.7,1.3,2,4,5,7.7,7,9,9.3,12.7,20,29.3,42.7,44.7,44.7,37.7,46,49.3,54,47,41.3,60.7,63.3,72.7,63.7,63.7,59,53.7,66.7,81.3,82,75.3,55,52.7,41.3,71,71.7,85,80,80,71,49.3,46.3,38,36.7,20.3,13.3];
  {
    const x0 = 80, x1 = 910, y0 = 500, y1 = 130, mx = 120, n = ORD.length;
    const X = i => x0 + (x1 - x0) * i / (n - 1), Y = v => y0 - (y0 - y1) * v / mx;
    const path = a => a.map((v, i) => (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(v).toFixed(1)).join("");
    const F = 'font-family="JetBrains Mono,monospace"';
    let h = `<defs><linearGradient id="edArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d8cff" stop-opacity=".35"/><stop offset="1" stop-color="#6d8cff" stop-opacity="0"/></linearGradient>
      <linearGradient id="edLine" x1="0" x2="1"><stop offset="0" stop-color="#ff3d2e"/><stop offset=".6" stop-color="#ff6a3d"/><stop offset="1" stop-color="#ffb547"/></linearGradient></defs>
      <text x="80" y="62" fill="#fff" font-family="Outfit,sans-serif" font-weight="800" font-size="30" letter-spacing="-.5">MONTHLY SALES ORDERS</text>
      <text x="80" y="92" fill="#9a9eaa" font-size="13" ${F}>2006 TO 2010 · ACTUAL vs 3 MONTH MOVING AVERAGE</text>`;
    [0, 30, 60, 90, 120].forEach(v => h += `<line x1="${x0}" x2="${x1}" y1="${Y(v)}" y2="${Y(v)}" stroke="#1d1f25"/><text x="${x0 - 14}" y="${Y(v) + 4}" text-anchor="end" fill="#5d616c" font-size="12" ${F}>${v}</text>`);
    [2006, 2007, 2008, 2009, 2010].forEach((yr, k) => { const i = k * 12; h += `<text x="${X(i)}" y="${y0 + 28}" text-anchor="middle" fill="#9a9eaa" font-size="12" ${F}>${yr}</text>`; });
    h += `<path d="${path(ORD)}L${X(n - 1)} ${y0}L${x0} ${y0}Z" fill="url(#edArea)"/>
      <path d="${path(ORD)}" fill="none" stroke="#6d8cff" stroke-width="1.6" stroke-opacity=".9"/>
      <path class="edma" d="${path(MA)}" fill="none" stroke="url(#edLine)" stroke-width="4" stroke-linecap="round"/>
      <circle cx="${X(38)}" cy="${Y(120)}" r="6" fill="#ff3d2e"/><circle cx="${X(38)}" cy="${Y(120)}" r="14" fill="none" stroke="#ff3d2e" stroke-opacity=".4"/>
      <text x="${X(38) + 20}" y="${Y(120) + 4}" fill="#fff" font-size="13" ${F}>PEAK · 120 ORDERS · MAR 2009</text>
      <g ${F} font-size="12"><rect x="620" y="52" width="14" height="3" fill="#6d8cff"/><text x="642" y="58" fill="#c9ccd5">Actual</text>
      <rect x="720" y="51" width="14" height="5" rx="2" fill="#ff6a3d"/><text x="742" y="58" fill="#c9ccd5">3 month avg</text></g>`;
    trend.innerHTML = h;
    const ma = trend.querySelector(".edma"), len = ma.getTotalLength();
    ma.style.strokeDasharray = len; ma.style.strokeDashoffset = reduce ? 0 : len;
    new IntersectionObserver((es, io) => es.forEach(e => { if (e.isIntersecting) { ma.style.transition = "stroke-dashoffset 2.4s cubic-bezier(.6,0,.2,1)"; ma.style.strokeDashoffset = 0; io.disconnect(); } }), { threshold: .4 }).observe(scr);
  }
  show(0);

  /* ---- lightbox ---- */
  const lb = $("#edLb"), lbi = $("img", lb), lbt = $("#edLbT"), lba = $("#edLbA");
  let back = null;
  const open = (src, title, from) => { lbi.src = src; lbi.alt = title; lbt.textContent = title; lba.href = src; back = from || null; lb.classList.add("open"); };
  const close = () => { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); if (back) back.focus(); };
  scr.addEventListener("click", () => { const l = layers[cur]; if (l.tagName !== "IMG") return; open(l.src, l.alt); });
  document.addEventListener("click", e => { const b = e.target.closest("[data-cert]"); if (b) open(b.dataset.cert, b.dataset.title, b); });
  lb.addEventListener("click", e => { if (e.target !== lba) close(); });
  addEventListener("keydown", e => { if (e.key === "Escape") close(); });
})();
