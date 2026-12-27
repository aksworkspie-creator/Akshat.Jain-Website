/* Reconciliation Analytics: interactive rebuild of a Power BI suite on fictional data. */
(() => {
const D = window.RECON_DATA, ME = D.monthEnds, MN = D.months, LAST = MN.length - 1;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const BK = [["A: 0-30 Days", 0, 30], ["B: 31-60 Days", 31, 60], ["C: 61-90 Days", 61, 90], ["D: 91-120 Days", 91, 120], ["E: 121-180 Days", 121, 180], ["F: 181-365 Days", 181, 365], ["G: 365+ Days", 366, 1e9]];
const bucketOf = age => BK.findIndex(b => age >= b[1] && age <= b[2]);
const P = 0, C = 1, R = 2, B = 3, Y = 4, N = 5, Q = 6, S = 7, V = 8;
const FIELD = { region: R, business: B, party: Y, recon: N, reason: Q, sub: S };
const COL = ["#2f6fe4", "#1f2a8a", "#e8592b", "#7c3aed", "#3c9a3c", "#d4a017", "#0ea5a4", "#c2417b"];
const fmt = v => { const a = Math.abs(v); return (a >= 1e6 ? (v / 1e6).toFixed(2) + "M" : a >= 1e3 ? (v / 1e3).toFixed(1) + "K" : Math.round(v).toLocaleString("en-US")); };
const usd = v => (v < 0 ? "-$" : "$") + fmt(Math.abs(v)), pct = v => isFinite(v) ? (v * 100).toFixed(1) + "%" : "n/a";
const prevEnd = m => m > 0 ? ME[m - 1] : ME[0] - 31;

const st = { page: 0, m: LAST, region: -1, business: -1, bucket: -1, recon: -1, party: -1, reason: -1, sub: -1 };
const CROSS = ["region", "business", "bucket", "party", "reason", "sub", "recon"];

function labels(area, f) {
  const A = D.areas[area];
  return { region: D.regions, business: D.business, recon: D.reconcilers, reason: A.reasons, sub: A.subs, party: A.party === "employee" ? D.employees : D.vendors, bucket: BK.map(b => b[0]) }[f];
}
function rowsFor(area, m, except) {
  const out = [], end = ME[m];
  for (const r of D.areas[area].rows) {
    if (r[P] > end) continue;
    let ok = true;
    for (const f of CROSS) {
      if (f === except || st[f] < 0) continue;
      if (f === "bucket") { if (bucketOf(end - r[P]) !== st.bucket) { ok = false; break; } }
      else if (r[FIELD[f]] !== st[f]) { ok = false; break; }
    }
    if (ok) out.push(r);
  }
  return out;
}
function stats(area, m, except) {
  const s = { openCnt: 0, openVal: 0, clrCnt: 0, clrVal: 0, newCnt: 0, newVal: 0, a90Cnt: 0, a90Val: 0, a180Val: 0, a60Cnt: 0, a60Val: 0, hvCnt: 0, hvVal: 0, sOpenCnt: [0, 0, 0], sOpenVal: [0, 0, 0], sClrVal: [0, 0, 0], sClrCnt: [0, 0, 0], sNewCnt: [0, 0, 0], sNewVal: [0, 0, 0] };
  if (m < 0) return null;
  const end = ME[m], pe = prevEnd(m);
  for (const r of rowsFor(area, m, except)) {
    const open = r[C] === -1 || r[C] > end, age = end - r[P], v = r[V], k = r[S];
    if (open) { s.openCnt++; s.openVal += v; s.sOpenCnt[k]++; s.sOpenVal[k] += v;
      if (age > 90) { s.a90Cnt++; s.a90Val += v; } if (age > 180) s.a180Val += v; if (age > 60) { s.a60Cnt++; s.a60Val += v; } if (v >= 50000) { s.hvCnt++; s.hvVal += v; } }
    if (r[C] !== -1 && r[C] > pe && r[C] <= end) { s.clrCnt++; s.clrVal += v; s.sClrCnt[k]++; s.sClrVal[k] += v; }
    if (r[P] > pe && r[P] <= end) { s.newCnt++; s.newVal += v; s.sNewCnt[k]++; s.sNewVal[k] += v; }
  }
  return s;
}
function groupOpen(area, f, measure, except) {
  const end = ME[st.m], L = labels(area, f), acc = L.map(() => 0);
  for (const r of rowsFor(area, st.m, except)) {
    if (!(r[C] === -1 || r[C] > end)) continue;
    const i = f === "bucket" ? bucketOf(end - r[P]) : r[FIELD[f]];
    acc[i] += measure === "count" ? 1 : r[V];
  }
  return L.map((l, i) => ({ i, l, v: acc[i] }));
}

/* ---------- KPI helpers ---------- */
const NV = "#1f2a8a", GR = "#2f8a2f", RD = "#d4372c", PU = "#b13ab8", OR = "#e8592b";
const k = (h, c, big, lab, sub) => ({ h, c, big, lab, sub });
const KP = {
  open: k("Current Open Items", NV, c => fmt(c.s.openCnt), "Items", c => "Value: " + usd(c.s.openVal)),
  cleared: k("Cleared This Month", GR, c => fmt(c.s.clrCnt), "Cleared Items", c => "Value: " + usd(c.s.clrVal)),
  newm: k("New This Month", OR, c => fmt(c.s.newCnt), "New Items", c => "Value: " + usd(c.s.newVal)),
  prev: k("Prev Month Open Items", PU, c => c.p ? fmt(c.p.openCnt) : "n/a", "Items", c => "Value: " + (c.p ? usd(c.p.openVal) : "n/a")),
  mom: k("MoM Change %", PU, c => c.p ? pct((c.s.openCnt - c.p.openCnt) / c.p.openCnt) : "n/a", "Open item change", c => c.p ? "Value: " + usd(c.s.openVal - c.p.openVal) : "First month in view"),
  a90: k("Over 90 Days", RD, c => fmt(c.s.a90Cnt), "Follow-up Items", c => "Value: " + usd(c.s.a90Val)),
  crit: k("Critical Age", RD, c => usd(c.s.a180Val), "Aged 180+ exposure", c => pct(c.s.a180Val / (c.s.openVal || 1)) + " of open value"),
  exposure: k("Open Exposure", RD, c => fmt(c.s.openCnt), "Open Documents", c => "Open value: " + usd(c.s.openVal)),
  total: k("Total", NV, c => fmt(c.s.openCnt + c.s.clrCnt), "Documents in month", c => "Value: " + usd(c.s.openVal + c.s.clrVal)),
};
const PAGES = [
  { a: "grir", t: "GR/IR Summary", k: [KP.cleared, k("RNB / BNR Split", NV, c => fmt(c.s.openCnt), "Current Open Items", c => `RNB: ${usd(c.s.sOpenVal[0])} · BNR: ${usd(c.s.sOpenVal[1])}`), KP.exposure, KP.crit],
    r: [[[1, { t: "donut", h: "Region Exposure", s: "Open exposure by region", f: "region", m: "value" }], [1, { t: "donut", h: "GR/IR Risk by Business", s: "Open exposure by business", f: "business", m: "value" }], [1.2, { t: "hbar", h: "Count by Reason", s: "Open documents by follow-up reason", f: "reason", m: "count" }]],
        [[1, { t: "hbar", h: "Top Vendors by Open Exposure", s: "Open value by vendor", f: "party", m: "value", n: 6 }], [2.2, { t: "ageing", h: "Ageing Risk Profile", s: "Open exposure and items by ageing bucket" }]]] },
  { a: "grir", t: "GR/IR Detailed Summary", k: [k("Net Movement", GR, c => c.p ? usd(c.s.openVal - c.p.openVal) : "n/a", "Change in open value", c => "Resolution rate " + pct(c.s.clrCnt / ((c.p ? c.p.openCnt : 0) + c.s.newCnt || 1))), k("New This Period", GR, c => usd(c.s.newVal), "New exposure", c => "New items " + fmt(c.s.newCnt)), KP.crit, KP.mom],
    r: [[[1, { t: "water", h: "GR/IR Exposure Movement", s: "Opening to closing open value" }], [1.3, { t: "trend", h: "New vs Cleared Trend", s: "New, cleared and open value by month", ser: ["newVal", "clrVal", "openVal"], money: 1 }]]] },
  { a: "interim", t: "Interim Summary", k: [k("Gross Exposure", NV, c => usd(c.s.openVal + c.s.clrVal), "Open + cleared in month", c => "Items: " + fmt(c.s.openCnt + c.s.clrCnt)), KP.cleared, k("Net Open Exposure", NV, c => usd(c.s.openVal), "Active items " + "", c => "Items: " + fmt(c.s.openCnt)), k("High Value Open", RD, c => fmt(c.s.hvCnt), "Items ≥ $50K", c => "Value: " + usd(c.s.hvVal))],
    r: [[[1.5, { t: "trend", h: "Open, Cleared and Clearance %", s: "Open value, cleared value and clearance % by month", ser: ["openVal", "clrVal"], money: 1, pct: 1 }], [1, { t: "donut", h: "Exposure by Region", s: "Open value by region", f: "region", m: "value" }]],
        [[1, { t: "ageing", h: "Exposure by Ageing Bucket", s: "Items and open value by age" }], [1, { t: "hbar", h: "Open Value by Reason", s: "Where the exposure sits", f: "reason", m: "value" }]]] },
  { a: "acct", t: "Account Maintenance Summary", k: [k("Total Exposure", RD, c => fmt(c.s.openCnt), "Open Count", c => "Open amount: " + usd(c.s.openVal)), k("Reversals", PU, c => fmt(c.s.sNewCnt[1]), "Reversal items this month", c => "Value: " + usd(c.s.sNewVal[1])), k("Postings", NV, c => fmt(c.s.sNewCnt[0]), "New posting items", c => "Value: " + usd(c.s.sNewVal[0])), KP.cleared],
    r: [[[1.4, { t: "stack", h: "Region-wise Postings & Reversals", s: "Open documents by region and type", f: "region" }], [1, { t: "donut", h: "Business Unit Impact", s: "Open documents by business", f: "business", m: "count" }]],
        [[1.4, { t: "table", h: "Region Detail", f: "region", cols: ["sub0", "sub1", "clrCnt", "openVal"] }], [1, { t: "hbar", h: "Open Items by Reason", s: "Count of open documents", f: "reason", m: "count" }]]] },
  { a: "duties", t: "Duties Dashboard", k: [KP.total, KP.exposure, KP.cleared, KP.a90],
    r: [[[1, { t: "donut", h: "Region-wise Postings", s: "Open documents by region", f: "region", m: "count" }], [1, { t: "donut", h: "Business Unit Impact", s: "Open value by business", f: "business", m: "value" }], [1.3, { t: "trend", h: "Cleared, Open and Clear %", s: "By month", ser: ["clrVal", "openVal"], money: 1, pct: 1 }]],
        [[1.3, { t: "table", h: "Region Summary", f: "region", cols: ["clrVal", "openVal", "total"] }], [1, { t: "ageing", h: "Ageing Overview", s: "Open items by age" }]]] },
  { a: "freight", t: "Freight Dashboard", k: [KP.total, KP.exposure, KP.cleared, KP.a90],
    r: [[[1, { t: "donut", h: "Region-wise Postings", s: "Open documents by region", f: "region", m: "count" }], [1, { t: "donut", h: "Business Unit Impact", s: "Open value by business", f: "business", m: "value" }], [1.3, { t: "trend", h: "Cleared, Open and Clear %", s: "By month", ser: ["clrVal", "openVal"], money: 1, pct: 1 }]],
        [[1.3, { t: "table", h: "Region Summary", f: "region", cols: ["clrVal", "openVal", "total"] }], [1, { t: "hbar", h: "Top Carriers by Open Value", s: "Open value by counterparty", f: "party", m: "value", n: 5 }]]] },
  { a: "blocks", t: "Blocks Summary", k: [k("Current Blocked Items", NV, c => fmt(c.s.openCnt), "Items", c => "Value: " + usd(c.s.openVal)), k("Blocked Last Month", RD, c => c.p ? fmt(c.p.openCnt) : "n/a", "Comparison", c => "Value: " + (c.p ? usd(c.p.openVal) : "n/a")), k("Change", GR, c => c.p ? pct((c.s.openCnt - c.p.openCnt) / c.p.openCnt) : "n/a", "Change %", c => c.p ? "Value: " + usd(c.s.openVal - c.p.openVal) : ""), k("New", GR, c => fmt(c.s.newCnt), "New Blocked Items", c => "Value: " + usd(c.s.newVal)), k("Released", GR, c => fmt(c.s.clrCnt), "Released Items", c => "Value: " + usd(c.s.clrVal))],
    r: [[[1.2, { t: "table", h: "Region-wise Block Status", f: "region", cols: ["sub0", "sub1", "clrCnt"] }], [1.1, { t: "trend", h: "Block Movement Trend", s: "Blocked, new and released items", ser: ["openCnt", "newCnt", "clrCnt"], lines: 1 }], [1.1, { t: "hbar", h: "Blocked Items by Reason", s: "Open blocked items", f: "reason", m: "count" }]],
        [[1, { t: "hbar", h: "Top Vendor by Value", s: "Blocked value by vendor", f: "party", m: "value", n: 5 }], [1.3, { t: "ageing", h: "Blocked Ageing Overview", s: "Blocked items by age", noLine: 1 }]]] },
  { a: "logistics", t: "Logistics", k: [KP.open, k("Over 90 Days Follow-up", GR, c => fmt(c.s.a90Cnt), "Over 90 Items", c => "Value: " + usd(c.s.a90Val)), KP.mom, KP.newm, k("Released", GR, c => fmt(c.s.clrCnt), "Cleared Items", c => "Value: " + usd(c.s.clrVal))],
    r: [[[1.4, { t: "trend", h: "Logistics Movement Trend", s: "Open, cleared and new items", ser: ["openCnt", "clrCnt", "newCnt"], lines: 1 }], [1, { t: "table", h: "Vendor Level Status", f: "party", cols: ["clrVal", "openVal"], top: 6 }]],
        [[1, { t: "hbar", h: "Open Items by Reason", s: "Count of open items", f: "reason", m: "count" }], [1.4, { t: "ageing", h: "Aging Overview", s: "Open items by age", noLine: 1 }]]] },
  { a: "employees", t: "Employee Reconciliations", k: [KP.open, KP.cleared, KP.a90, KP.mom],
    r: [[[1, { t: "hbar", h: "Reason by Value", s: "Open value by reason", f: "reason", m: "value" }], [1, { t: "hbar", h: "Top Employee by Value", s: "Open value by employee", f: "party", m: "value", n: 5 }], [1, { t: "donut", h: "Open Items: Business Unit Impact", s: "Open value by business", f: "business", m: "value" }]],
        [[1, { t: "trend", h: "Month on Month Comparison", s: "Open exposure and cleared value", ser: ["openVal", "clrVal"], money: 1, lines: 1 }], [1.6, { t: "ageing", h: "Ageing Overview", s: "Open items by age", noLine: 1 }]]] },
  { a: "tradeA", t: "Entity A Trade Summary", k: [k("Current Open Items", NV, c => fmt(c.s.openCnt), "Items", c => `Payable: ${usd(c.s.sOpenVal[0])} · Receivable: ${usd(c.s.sOpenVal[1])}`), k("Past Due", RD, c => pct(c.s.a60Cnt / (c.s.openCnt || 1)), "Past Due % (60+ days)", c => "Value: " + usd(c.s.a60Val)), KP.cleared, KP.newm],
    r: [[[1.3, { t: "table", h: "Document Level by Region", f: "region", cols: ["clrCnt", "a60", "openCnt", "newCnt"] }], [1, { t: "trend", h: "Month on Month Comparison", s: "Open and cleared items", ser: ["openCnt", "clrCnt"], lines: 1 }], [1, { t: "donut", h: "Business Unit Impact", s: "Open items by business", f: "business", m: "count" }]],
        [[1, { t: "hbar", h: "Top Vendor by Value", s: "Open value by vendor", f: "party", m: "value", n: 5 }], [1, { t: "hbar", h: "Count by Reason", s: "Open documents by reason", f: "reason", m: "count" }], [1.1, { t: "ageing", h: "Ageing Overview", s: "Open items by age", noLine: 1 }]]] },
  { a: "advA", t: "Entity A Advances Summary", k: [KP.cleared, k("Current Open Items", NV, c => fmt(c.s.openCnt), "Items", c => "Paid: " + usd(c.s.openVal) + " · Payable: 0.00"), KP.a90, KP.mom],
    r: [[[1, { t: "hbar", h: "Count by Reason", s: "Open documents by advance type", f: "sub", m: "count" }], [1, { t: "donut", h: "Business Unit Impact", s: "Open documents by business", f: "business", m: "count" }], [1, { t: "donut", h: "Region Impact", s: "Open documents by region", f: "region", m: "count" }]],
        [[1, { t: "hbar", h: "Top Vendor by Value", s: "Advance paid by vendor", f: "party", m: "value", n: 5 }], [1.8, { t: "ageing", h: "Open Advances Ageing Overview", s: "Documents and advance paid by age" }]]] },
  { a: "advA", t: "Entity A Advance Detailed", k: [k("Open Items This Month", NV, c => fmt(c.s.openCnt), "Items", c => "Paid: " + usd(c.s.openVal)), KP.prev, KP.mom, KP.newm, KP.cleared],
    r: [[[1, { t: "hbar", h: "Documents by Action Plan", s: "Open documents by next action", f: "reason", m: "count" }], [1.8, { t: "trend", h: "Month on Month Document Comparison", s: "Active and cleared items", ser: ["openCnt", "clrCnt"], lines: 1 }]]] },
  { a: "tradeB", t: "Entity B Trade Summary", k: [k("Current Open Items", NV, c => fmt(c.s.openCnt), "Items", c => `Payable: ${usd(c.s.sOpenVal[0])} · Receivable: ${usd(c.s.sOpenVal[1])}`), k("Past Due", RD, c => pct(c.s.a60Cnt / (c.s.openCnt || 1)), "Past Due % (60+ days)", c => "Value: " + usd(c.s.a60Val)), KP.cleared, KP.newm],
    r: [[[1.3, { t: "table", h: "Document Level by Region", f: "region", cols: ["clrCnt", "a60", "openCnt", "newCnt"] }], [1, { t: "trend", h: "Month on Month Comparison", s: "Open and cleared items", ser: ["openCnt", "clrCnt"], lines: 1 }], [1, { t: "donut", h: "Business Unit Impact", s: "Open items by business", f: "business", m: "count" }]],
        [[1, { t: "hbar", h: "Top Vendor by Value", s: "Open value by vendor", f: "party", m: "value", n: 5 }], [1, { t: "hbar", h: "Count by Reason", s: "Open documents by reason", f: "reason", m: "count" }], [1.1, { t: "ageing", h: "Ageing Overview", s: "Open items by age", noLine: 1 }]]] },
  { a: "advB", t: "Entity B Advances Summary", k: [KP.cleared, k("Current Open Items", NV, c => fmt(c.s.openCnt), "Open Count", c => "Paid: " + usd(c.s.openVal) + " · Payable: 0.00"), KP.a90, KP.mom],
    r: [[[1, { t: "hbar", h: "Count by Reason", s: "Open documents by advance type", f: "sub", m: "count" }], [1, { t: "donut", h: "Business Unit Impact", s: "Open documents by business", f: "business", m: "count" }], [1, { t: "donut", h: "Region Impact", s: "Open documents by region", f: "region", m: "count" }]],
        [[1, { t: "hbar", h: "Top Vendor by Value", s: "Advance paid by vendor", f: "party", m: "value", n: 5 }], [1.8, { t: "ageing", h: "Open Advances Ageing Overview", s: "Documents and advance paid by age" }]]] },
  { a: "advB", t: "Entity B Advance Detailed", k: [k("Open Items This Month", NV, c => fmt(c.s.openCnt), "Items", c => "Value: " + usd(c.s.openVal)), KP.prev, KP.mom, KP.newm, KP.cleared],
    r: [[[1, { t: "hbar", h: "Documents by Action Plan", s: "Open documents by next action", f: "reason", m: "count" }], [1.8, { t: "trend", h: "Month on Month Document Comparison", s: "Active and cleared items", ser: ["openCnt", "clrCnt"], lines: 1 }]]] },
];
const TABN = ["GR/IR Summary", "GR/IR Detailed", "Interim", "Account Maint.", "Duties", "Freight", "Blocks", "Logistics", "Employees", "Entity A Trade", "Entity A Advances", "Entity A Adv. Detail", "Entity B Trade", "Entity B Advances", "Entity B Adv. Detail"];

/* ---------- visuals ---------- */
const T = (x, y, s, a = "") => `<text x="${x}" y="${y}" ${a}>${esc(s)}</text>`;
const tipA = (t) => `data-tip="${esc(t)}"`;
function donut(pg, v, w, h) {
  const g = groupOpen(pg.a, v.f, v.m, v.f).filter(d => d.v > 0), tot = g.reduce((a, d) => a + d.v, 0) || 1;
  const R = Math.min(h * .4, w * .2), ri = R * .62, cx = w * .36, cy = h * .5;
  let ang = -Math.PI / 2, o = "";
  const pt = (a, r) => `${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
  g.forEach((d, n) => {
    const a2 = ang + 2 * Math.PI * d.v / tot, big = a2 - ang > Math.PI ? 1 : 0, on = st[v.f] < 0 || st[v.f] === d.i;
    const lbl = `${d.l}: ${v.m === "count" ? fmt(d.v) + " items" : usd(d.v)} (${pct(d.v / tot)})`;
    const path = g.length === 1 ? `M${pt(-Math.PI / 2, R)} A${R} ${R} 0 1 1 ${pt(-Math.PI / 2 - .001, R)} L${pt(-Math.PI / 2 - .001, ri)} A${ri} ${ri} 0 1 0 ${pt(-Math.PI / 2, ri)} Z` : `M${pt(ang, R)} A${R} ${R} 0 ${big} 1 ${pt(a2, R)} L${pt(a2, ri)} A${ri} ${ri} 0 ${big} 0 ${pt(ang, ri)} Z`;
    o += `<path class="sel" d="${path}" fill="${COL[d.i % COL.length]}" opacity="${on ? 1 : .25}" data-f="${v.f}" data-v="${d.i}" ${tipA(lbl)}/>`;
    ang = a2;
  });
  o += T(cx, cy + 6, v.m === "count" ? fmt(tot) : usd(tot), `text-anchor="middle" font-size="${Math.max(11, ri * (v.m === "count" ? .5 : .36)).toFixed(1)}" font-weight="700" fill="#1f2430"`);
  const lx = cx + R + 22;
  g.slice(0, 7).forEach((d, n) => { const y = cy - (Math.min(g.length, 7) * 17) / 2 + n * 17 + 10;
    o += `<g class="sel" data-f="${v.f}" data-v="${d.i}" opacity="${st[v.f] < 0 || st[v.f] === d.i ? 1 : .35}"><rect x="${lx}" y="${y - 9}" width="9" height="9" rx="2" fill="${COL[d.i % COL.length]}"/>` + T(lx + 14, y, d.l.length > 18 ? d.l.slice(0, 17) + "…" : d.l, `font-size="11" fill="#3a4050"`) + T(w - 6, y, pct(d.v / tot), `font-size="11" fill="#6b7080" text-anchor="end"`) + `</g>`; });
  return o;
}
function hbar(pg, v, w, h) {
  let g = groupOpen(pg.a, v.f, v.m, v.f).filter(d => d.v > 0).sort((a, b) => b.v - a.v).slice(0, v.n || 7);
  const mx = Math.max(...g.map(d => d.v), 1), lw = Math.min(150, w * .42), bh = Math.min(22, (h - 10) / Math.max(g.length, 1) - 5);
  let o = "";
  g.forEach((d, n) => { const y = 6 + n * (bh + 5), bw = (w - lw - 50) * d.v / mx, on = st[v.f] < 0 || st[v.f] === d.i;
    const lbl = d.l.length > 24 ? d.l.slice(0, 23) + "…" : d.l;
    o += `<g class="sel" data-f="${v.f}" data-v="${d.i}" opacity="${on ? 1 : .3}" ${tipA(`${d.l}: ${v.m === "count" ? fmt(d.v) + " items" : usd(d.v)}`)}>` + T(lw - 6, y + bh * .7, lbl, `font-size="11" font-style="italic" font-weight="600" fill="#1f2430" text-anchor="end"`) +
      `<rect x="${lw}" y="${y}" width="${Math.max(2, bw).toFixed(1)}" height="${bh}" fill="#e8592b" rx="2"/>` + T(lw + Math.max(2, bw) + 5, y + bh * .7, v.m === "count" ? fmt(d.v) : usd(d.v), `font-size="10.5" font-weight="700" fill="#3a4050"`) + `</g>`; });
  if (!g.length) o = T(w / 2, h / 2, "No open items for this selection", `text-anchor="middle" font-size="12" fill="#8b8f99"`);
  return o;
}
function ageing(pg, v, w, h) {
  const cnt = groupOpen(pg.a, "bucket", "count", "bucket"), val = groupOpen(pg.a, "bucket", "value", "bucket");
  const mc = Math.max(...cnt.map(d => d.v), 1), mv = Math.max(...val.map(d => d.v), 1), L = 38, Rr = v.noLine ? 10 : 46, top = 30, bot = h - 34, cw = (w - L - Rr) / BK.length;
  let o = `<line x1="${L}" y1="${bot}" x2="${w - Rr}" y2="${bot}" stroke="#d8dbe1"/>`;
  [0, .5, 1].forEach(f => { const y = bot - (bot - top) * f; o += `<line x1="${L}" y1="${y}" x2="${w - Rr}" y2="${y}" stroke="#eef0f3" stroke-dasharray="3 3"/>` + T(L - 5, y + 4, fmt(mc * f), `font-size="10" fill="#6b7080" text-anchor="end"`) + (v.noLine ? "" : T(w - Rr + 5, y + 4, usd(mv * f), `font-size="10" fill="#6b7080"`)); });
  let line = "";
  BK.forEach((b, i) => { const x = L + i * cw + cw * .18, bw = cw * .64, bh = (bot - top) * cnt[i].v / mc, on = st.bucket < 0 || st.bucket === i;
    o += `<g class="sel" data-f="bucket" data-v="${i}" opacity="${on ? 1 : .3}" ${tipA(`${b[0]}: ${fmt(cnt[i].v)} items · ${usd(val[i].v)}`)}><rect x="${x.toFixed(1)}" y="${(bot - bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${v.noLine ? "#e8592b" : "#2a1f8f"}" rx="2"/>` +
      T(x + bw / 2, bot - bh - 4, fmt(cnt[i].v), `font-size="10.5" font-weight="700" fill="#1f2430" text-anchor="middle"`) + `</g>` +
      T(x + bw / 2, bot + 13, b[0].split(":")[0] + ": " + b[0].split(": ")[1].replace(" Days", ""), `font-size="10" font-style="italic" font-weight="700" fill="#1f2a8a" text-anchor="middle"`) + T(x + bw / 2, bot + 25, "Days", `font-size="9.5" font-style="italic" fill="#1f2a8a" text-anchor="middle"`);
    const y = bot - (bot - top) * val[i].v / mv; line += `${i ? "L" : "M"}${(x + bw / 2).toFixed(1)} ${y.toFixed(1)} `; });
  if (!v.noLine) { o += `<path d="${line}" fill="none" stroke="#d4372c" stroke-width="2" stroke-dasharray="2 3"/>`;
    BK.forEach((b, i) => { const x = L + i * cw + cw * .5, y = bot - (bot - top) * val[i].v / mv; o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="#d4372c" ${tipA(`${b[0]}: ${usd(val[i].v)}`)}/>`; });
    o += `<rect x="${L}" y="2" width="8" height="8" rx="4" fill="#2a1f8f"/>` + T(L + 12, 10, "Items", `font-size="10" fill="#3a4050"`) + `<rect x="${L + 50}" y="2" width="8" height="8" rx="4" fill="#d4372c"/>` + T(L + 62, 10, "Open value", `font-size="10" fill="#3a4050"`); }
  return o;
}
function trend(pg, v, w, h) {
  const ss = MN.map((_, m) => stats(pg.a, m)), S = v.ser, NAME = { openVal: "Open value", clrVal: "Cleared value", newVal: "New value", openCnt: "Open items", clrCnt: "Cleared items", newCnt: "New items" };
  const C3 = ["#2f6fe4", "#1f2a8a", "#e8592b"], f = v.money ? usd : fmt;
  const mx = Math.max(1, ...ss.flatMap(s => S.map(k => s[k]))), L = 46, Rr = v.pct ? 44 : 12, top = 22, bot = h - 22, cw = (w - L - Rr) / MN.length;
  let o = "";
  [0, .5, 1].forEach(fr => { const y = bot - (bot - top) * fr; o += `<line x1="${L}" y1="${y}" x2="${w - Rr}" y2="${y}" stroke="#eef0f3" stroke-dasharray="3 3"/>` + T(L - 5, y + 4, f(mx * fr), `font-size="10" fill="#6b7080" text-anchor="end"`); });
  MN.forEach((m, i) => { const cx = L + i * cw + cw / 2, on = i === st.m;
    o += `<g class="sel" data-month="${i}">` + T(cx, bot + 14, m, `font-size="10.5" text-anchor="middle" font-weight="${on ? 800 : 500}" fill="${on ? "#d4372c" : "#3a4050"}"`) + `</g>`;
    if (!v.lines) { const bw = cw * .7 / S.length;
      S.forEach((k, j) => { const bh = (bot - top) * ss[i][k] / mx, x = cx - cw * .35 + j * bw;
        o += `<rect class="sel" data-month="${i}" x="${x.toFixed(1)}" y="${(bot - bh).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${bh.toFixed(1)}" fill="${C3[j]}" opacity="${on ? 1 : .55}" rx="2" ${tipA(`${m} · ${NAME[k]}: ${f(ss[i][k])}`)}/>`; }); } });
  if (v.lines) S.forEach((k, j) => { let d = ""; MN.forEach((m, i) => { const x = L + i * cw + cw / 2, y = bot - (bot - top) * ss[i][k] / mx; d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)} `; o += `<circle class="sel" data-month="${i}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i === st.m ? 5 : 3.5}" fill="${C3[j]}" ${tipA(`${m} · ${NAME[k]}: ${f(ss[i][k])}`)}/>`; }); o = `<path d="${d}" fill="none" stroke="${C3[j]}" stroke-width="2.2"/>` + o; });
  if (v.pct) { let d = ""; const pv = ss.map(s => s.clrVal / ((s.clrVal + s.openVal) || 1)), pm = Math.max(...pv, .01);
    MN.forEach((m, i) => { const x = L + i * cw + cw / 2, y = bot - (bot - top) * pv[i] / pm; d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)} `; o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.5" fill="#d4372c" ${tipA(`${m} · Clearance %: ${pct(pv[i])}`)}/>`; });
    o += `<path d="${d}" fill="none" stroke="#d4372c" stroke-width="2" stroke-dasharray="2 3"/>`;
    [0, .5, 1].forEach(fr => o += T(w - Rr + 5, bot - (bot - top) * fr + 4, pct(pm * fr), `font-size="10" fill="#6b7080"`)); }
  let lx = L; S.forEach((k, j) => { o += `<rect x="${lx}" y="3" width="8" height="8" rx="4" fill="${C3[j]}"/>` + T(lx + 12, 11, NAME[k], `font-size="10" fill="#3a4050"`); lx += NAME[k].length * 5.6 + 26; });
  if (v.pct) o += `<rect x="${lx}" y="3" width="8" height="8" rx="4" fill="#d4372c"/>` + T(lx + 12, 11, "Clearance %", `font-size="10" fill="#3a4050"`);
  return o;
}
function water(pg, v, w, h) {
  const s = stats(pg.a, st.m), p = stats(pg.a, st.m - 1), open0 = p ? p.openVal : 0;
  const steps = [["Opening", open0, "t"], ["New", s.newVal, "+"], ["Cleared", -s.clrVal, "-"], ["Closing", s.openVal, "t"]];
  const mx = Math.max(open0 + s.newVal, s.openVal, 1), L = 52, top = 24, bot = h - 24, cw = (w - L - 10) / 4, Y = x => bot - (bot - top) * x / mx;
  let o = "", run = 0;
  [0, .5, 1].forEach(fr => { const y = bot - (bot - top) * fr; o += `<line x1="${L}" y1="${y}" x2="${w - 10}" y2="${y}" stroke="#eef0f3" stroke-dasharray="3 3"/>` + T(L - 5, y + 4, usd(mx * fr), `font-size="10" fill="#6b7080" text-anchor="end"`); });
  steps.forEach(([n, val, kd], i) => { const x = L + i * cw + cw * .2, bw = cw * .6; let a, b;
    if (kd === "t") { a = 0; b = val; run = val; } else { a = run; b = run + val; run = b; }
    const y1 = Y(Math.max(a, b)), y2 = Y(Math.min(a, b)), col = kd === "t" ? "#9fb6e8" : kd === "+" ? "#8fcf8f" : "#e7a0a0";
    o += `<rect x="${x.toFixed(1)}" y="${y1.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(1, y2 - y1).toFixed(1)}" fill="${col}" ${tipA(`${n}: ${usd(val)}`)}/>` + T(x + bw / 2, y1 - 5, usd(val), `font-size="10.5" font-weight="700" fill="#1f2430" text-anchor="middle"`) + T(x + bw / 2, bot + 14, n, `font-size="11" fill="#3a4050" text-anchor="middle"`); });
  o += `<rect x="${L}" y="4" width="8" height="8" fill="#8fcf8f"/>` + T(L + 12, 12, "Increase", `font-size="10" fill="#3a4050"`) + `<rect x="${L + 70}" y="4" width="8" height="8" fill="#e7a0a0"/>` + T(L + 82, 12, "Decrease", `font-size="10" fill="#3a4050"`);
  return o;
}
function stack(pg, v, w, h) {
  const L = labels(pg.a, v.f), subs = D.areas[pg.a].subs, end = ME[st.m], acc = L.map(() => [0, 0, 0]);
  for (const r of rowsFor(pg.a, st.m, v.f)) if (r[C] === -1 || r[C] > end) acc[r[FIELD[v.f]]][r[S]]++;
  const tot = acc.map(a => a[0] + a[1] + a[2]), mx = Math.max(...tot, 1), Lx = 34, top = 24, bot = h - 22, cw = (w - Lx - 10) / L.length, C2 = ["#5cc45c", "#2f6fe4", "#e8592b"];
  let o = "";
  L.forEach((l, i) => { const x = Lx + i * cw + cw * .25, bw = cw * .5, on = st[v.f] < 0 || st[v.f] === i; let y = bot;
    o += `<g class="sel" data-f="${v.f}" data-v="${i}" opacity="${on ? 1 : .3}">`;
    subs.forEach((sname, j) => { const bh = (bot - top) * acc[i][j] / mx; y -= bh; if (bh > 0) o += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${C2[j]}" ${tipA(`${l} · ${sname}: ${fmt(acc[i][j])}`)}/>` + (bh > 14 ? T(x + bw / 2, y + bh / 2 + 4, fmt(acc[i][j]), `font-size="10" fill="#fff" text-anchor="middle" font-weight="700"`) : ""); });
    o += T(x + bw / 2, y - 5, fmt(tot[i]), `font-size="11" font-weight="700" fill="#1f2430" text-anchor="middle"`) + T(x + bw / 2, bot + 14, l, `font-size="10.5" fill="#3a4050" text-anchor="middle"`) + `</g>`; });
  let lx = Lx; subs.forEach((s, j) => { o += `<rect x="${lx}" y="4" width="8" height="8" rx="4" fill="${C2[j]}"/>` + T(lx + 12, 12, s, `font-size="10" fill="#3a4050"`); lx += s.length * 6 + 28; });
  return o;
}
function table(pg, v) {
  const L = labels(pg.a, v.f), subs = D.areas[pg.a].subs, end = ME[st.m], pe = prevEnd(st.m);
  const HD = { sub0: subs[0], sub1: subs[1], clrCnt: "Cleared", clrVal: "Cleared $", openVal: "Open $", openCnt: "Open", total: "Total $", a60: "Past due", newCnt: "New" };
  const acc = L.map(() => ({ sub0: 0, sub1: 0, clrCnt: 0, clrVal: 0, openVal: 0, openCnt: 0, total: 0, a60: 0, newCnt: 0 }));
  for (const r of rowsFor(pg.a, st.m, v.f)) { const a = acc[r[FIELD[v.f]]], open = r[C] === -1 || r[C] > end;
    if (open) { a.openCnt++; a.openVal += r[V]; a.total += r[V]; if (r[S] === 0) a.sub0++; else a.sub1++; if (end - r[P] > 60) a.a60++; }
    if (r[C] !== -1 && r[C] > pe && r[C] <= end) { a.clrCnt++; a.clrVal += r[V]; a.total += r[V]; }
    if (r[P] > pe && r[P] <= end) a.newCnt++; }
  let idx = L.map((_, i) => i).filter(i => acc[i].openCnt + acc[i].clrCnt > 0);
  if (v.top) idx = idx.sort((a, b) => acc[b].openVal - acc[a].openVal).slice(0, v.top);
  const money = c => /Val|total/.test(c), cell = (c, x) => money(c) ? usd(x) : fmt(x);
  let o = `<div class="tbw"><table class="tb"><thead><tr><th>${v.f === "party" ? (D.areas[pg.a].party === "employee" ? "Employee" : "Vendor") : "Region"}</th>${v.cols.map(c => `<th>${esc(HD[c])}</th>`).join("")}</tr></thead><tbody>`;
  const T0 = {}; v.cols.forEach(c => T0[c] = 0);
  idx.forEach(i => { v.cols.forEach(c => T0[c] += acc[i][c]); o += `<tr class="sel${st[v.f] === i ? " on" : ""}" data-f="${v.f}" data-v="${i}"><td>${esc(L[i])}</td>${v.cols.map(c => `<td>${cell(c, acc[i][c])}</td>`).join("")}</tr>`; });
  o += `<tr class="tot"><td>Total</td>${v.cols.map(c => `<td>${cell(c, T0[c])}</td>`).join("")}</tr></tbody></table></div>`;
  return o;
}
const DRAW = { donut, hbar, ageing, trend, water, stack };

/* ---------- page render ---------- */
const canvas = $("#canvas"), tabs = $("#pages");
tabs.innerHTML = TABN.map((n, i) => `<button type="button" role="tab" aria-selected="${!i}" data-p="${i}">${esc(n)}</button>`).join("");
function render() {
  const pg = PAGES[st.page], A = D.areas[pg.a];
  const opt = (f, all, L, cur) => `<label>${all}<select data-s="${f}"><option value="-1">All</option>${L.map((l, i) => `<option value="${i}"${cur === i ? " selected" : ""}>${esc(l)}</option>`).join("")}</select></label>`;
  let h = `<div class="hd"><div class="mono">AJ</div><div class="rt">${esc(pg.t)}</div><div class="sl">
    <label>Month<select data-s="m">${MN.map((m, i) => `<option value="${i}"${st.m === i ? " selected" : ""}>${m}</option>`).join("")}</select></label>
    ${opt("region", "Region", D.regions, st.region)}${opt("business", "Business", D.business, st.business)}${opt("bucket", "Ageing Bucket", BK.map(b => b[0]), st.bucket)}${opt("recon", "Reconciler", D.reconcilers, st.recon)}
    <button class="rs" type="button" data-reset title="Reset all filters" aria-label="Reset all filters">↺</button></div></div><div class="body">`;
  const s = stats(pg.a, st.m), p = stats(pg.a, st.m - 1), ctx = { s, p, area: pg.a };
  h += `<div class="row" style="flex:0 0 118px">` + pg.k.map(q => `<div class="card kpi" style="flex:1;--kc:${q.c}"><h4>${esc(q.h)}</h4><div class="big">${esc(q.big(ctx))}</div><div class="lab">${esc(q.lab)}</div><div class="sub">${esc(q.sub(ctx))}</div></div>`).join("") + `</div>`;
  const ids = [];
  pg.r.forEach(row => { h += `<div class="row" style="flex:1">`; row.forEach(([wt, v]) => { const id = "v" + ids.length; ids.push([id, v]);
    h += `<div class="card viz" style="flex:${wt}"><h4>${esc(v.h)}</h4>${v.s ? `<p class="vs">${esc(v.s)}</p>` : ""}${v.t === "table" ? table(pg, v) : `<svg id="${id}"></svg>`}</div>`; }); h += `</div>`; });
  const act = CROSS.filter(f => st[f] >= 0).map(f => `<span data-clear="${f}">${esc({ region: "Region", business: "Business", bucket: "Ageing", party: A.party === "employee" ? "Employee" : "Vendor", reason: "Reason", sub: "Type", recon: "Reconciler" }[f])}: ${esc(labels(pg.a, f)[st[f]])} ✕</span>`);
  h += `</div><div class="foot"><div class="chips">${act.length ? act.join("") : "Click any bar, slice or row to filter the whole page"}</div><div>As of ${MN[st.m]} · fictional sample data</div></div>`;
  canvas.innerHTML = h;
  ids.forEach(([id, v]) => { if (v.t === "table") return; const el = $("#" + id, canvas), w = el.clientWidth, hh = el.clientHeight; el.setAttribute("viewBox", `0 0 ${w} ${hh}`); el.innerHTML = DRAW[v.t](pg, v, w, hh); });
  $$("button", tabs).forEach((b, i) => b.setAttribute("aria-selected", i === st.page));
}
const resetCross = () => CROSS.forEach(f => st[f] = -1);
canvas.addEventListener("change", e => { const s = e.target.dataset.s; if (!s) return; st[s] = +e.target.value; render(); });
canvas.addEventListener("click", e => {
  const t = e.target.closest("[data-f],[data-month],[data-reset],[data-clear]"); if (!t) return;
  if (t.dataset.reset !== undefined) { resetCross(); st.m = LAST; }
  else if (t.dataset.clear) st[t.dataset.clear] = -1;
  else if (t.dataset.month !== undefined) st.m = +t.dataset.month;
  else { const f = t.dataset.f, v = +t.dataset.v; st[f] = st[f] === v ? -1 : v; }
  hideTip(); render();
});
tabs.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; st.page = +b.dataset.p; ["party", "reason", "sub"].forEach(f => st[f] = -1); render(); b.scrollIntoView({ block: "nearest", inline: "nearest" }); });
$("#resetAll").addEventListener("click", () => { resetCross(); st.m = LAST; render(); });
$("#howBtn").addEventListener("click", e => { const how = $("#how"); how.hidden = !how.hidden; e.currentTarget.setAttribute("aria-expanded", !how.hidden); fit(); });
$("#csvBtn").addEventListener("click", () => {
  const lines = ["Area,Document,Posting Date,Cleared Date,Region,Business,Counterparty,Reconciler,Reason,Subtype,Amount USD"], base = new Date(D.base + "T00:00:00Z");
  const day = n => new Date(base.getTime() + n * 864e5).toISOString().slice(0, 10), q = s => `"${String(s).replace(/"/g, '""')}"`;
  Object.entries(D.areas).forEach(([key, A]) => A.rows.forEach((r, i) => lines.push([q(A.title), `${key.toUpperCase()}-${100001 + i}`, day(r[P]), r[C] === -1 ? "" : day(r[C]), D.regions[r[R]], D.business[r[B]], q((A.party === "employee" ? D.employees : D.vendors)[r[Y]]), D.reconcilers[r[N]], q(A.reasons[r[Q]]), q(A.subs[r[S]]), r[V].toFixed(2)].join(","))));
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/csv" })); a.download = "reconciliation_sample_data.csv"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
});
/* tooltip */
const tip = $("#tip"), hideTip = () => tip.hidden = true;
canvas.addEventListener("mousemove", e => { const t = e.target.closest("[data-tip]"); if (!t) return hideTip(); tip.textContent = t.dataset.tip; tip.hidden = false; tip.style.left = Math.min(innerWidth - tip.offsetWidth - 8, e.clientX + 14) + "px"; tip.style.top = (e.clientY + 14) + "px"; });
canvas.addEventListener("mouseleave", hideTip);
/* keyboard: left/right pages */
addEventListener("keydown", e => { if (e.target.tagName === "SELECT") return; if (e.key === "ArrowRight" || e.key === "ArrowLeft") { st.page = (st.page + (e.key === "ArrowRight" ? 1 : PAGES.length - 1)) % PAGES.length; render(); } });
/* scale canvas to fit */
const stage = $("#stage");
function fit() { const sw = stage.clientWidth - 32, sh = innerHeight - stage.offsetTop - tabs.offsetHeight - $(".rot").offsetHeight - 12; const sc = Math.min(sw / 1280, Math.max(sh - 32, 240) / 720, 1.4); canvas.style.transform = `scale(${sc})`; stage.style.height = (720 * sc + 32) + "px"; canvas.style.left = Math.max(16, (stage.clientWidth - 1280 * sc) / 2) + "px"; }
addEventListener("resize", fit);
const q = new URLSearchParams(location.search).get("p"); if (q && +q >= 0 && +q < PAGES.length) st.page = +q;
render(); fit();
if (document.fonts) document.fonts.ready.then(fit);
})();
