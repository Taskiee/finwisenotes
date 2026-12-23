/* Keyword search over every section. The index is in search-index.js, built by build.py. */
{
const root = document.body.dataset.root || "";
const panel = document.getElementById("results"), list = panel.querySelector("ul"), count = document.getElementById("count");
const boxes = [...document.querySelectorAll('input[type=search]')];
const alias = {
  p2p: ["peer-to-peer"], mdr: ["merchant discount"], aa: ["account aggregator"], ocen: ["uli"], fldg: ["loss guarantee"], dlg: ["loss guarantee"], dpdp: ["privacy"], gdpr: ["dpdp", "privacy"], scam: ["fraud"], phonepe: ["upi"], gpay: ["google pay"], paytm: ["payments bank"], ltv: ["lifetime value"], usdt: ["stablecoin"], "e-rupee": ["digital rupee", "e₹"], irdai: ["insurance"], neobank: ["digital bank"], question: ["practice"], news: ["timeline"], "peer-to-peer": ["p2p"], kyc: ["onboarding", "identity"], ba: ["analyst"], bnpl: ["buy now"],
  cbdc: ["digital currency"], crypto: ["blockchain", "cryptocurrency"], sme: ["msme", "small firms"], msme: ["sme"],
  insurance: ["insurtech"], loan: ["lending", "credit"], loans: ["lending", "credit"], alipay: ["ant"], alibaba: ["ant"],
  rules: ["regulation"], law: ["regulation"], stakeholders: ["stakeholder"], card: ["emv", "tokenisation"], tokenization: ["tokenisation"],
  robo: ["robo-advisor"], ai: ["machine learning"], format: ["structure"], marks: ["blueprint"]
};
const stop = new Set("a an and are as at be by for from how in is it of on or the to what which why with does do explain discuss".split(" "));
const norm = s => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[’']/g, "");
const esc = s => s.replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const docs = window.SEARCH_INDEX.map(d => ({ ...d, nt: norm(d.t), nh: norm(d.h), nx: norm(d.x) }));
const vocab = [...new Set(docs.flatMap(d => (d.nt + " " + d.nh + " " + d.nx).match(/[a-z][a-z-]{3,}/g) || []))];

// true when the words differ by one typo
function near(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, miss = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++miss > 1) return false;
    if (a[i] === b[j + 1] && a[i + 1] === b[j]) { i += 2; j += 2; }
    else if (a.length > b.length) i++;
    else if (a.length < b.length) j++;
    else { i++; j++; }
  }
  return miss + (a.length - i) + (b.length - j) <= 1;
}
const starts = (text, w) => {            // whole word or word start
  let n = 0, i = -1;
  while ((i = text.indexOf(w, i + 1)) > -1) if (i === 0 || !/[a-z0-9]/.test(text[i - 1])) n++;
  return n;
};
function terms(q) {
  let ws = norm(q).match(/[a-z0-9][a-z0-9-]*/g) || [];
  const kept = ws.filter(w => !stop.has(w));
  if (kept.length) ws = kept;
  return ws.map(w => {
    let alts = [w];
    if (w.length > 4 && w.endsWith("s")) alts.push(w.slice(0, -1));
    if (w.length > 4 && !docs.some(d => starts(d.nt + " " + d.nh + " " + d.nx, w))) alts.push(...vocab.filter(v => near(w, v)).slice(0, 3));
    return { main: alts, extra: alias[w] || [] };
  });
}
function search(q) {
  const ts = terms(q);
  if (!ts.length) return { hits: [], words: [] };
  const phrase = norm(q).trim();
  const hits = [];
  for (const d of docs) {
    let score = 0, matched = 0;
    for (const t of ts) {
      let s = 0;
      for (const [set, k] of [[t.main, 1], [t.extra, .35]]) for (const w of set)
        s = Math.max(s, k * (12 * !!starts(d.nt, w) + 10 * !!starts(d.nh, w) + 2 * Math.min(starts(d.nx, w), 5)));
      if (s) matched++;
      score += s;
    }
    if (!matched) continue;
    if (phrase.includes(" ") && (d.nh + " " + d.nt + " " + d.nx).includes(phrase)) score += 15;
    hits.push({ d, matched, score });
  }
  const best = Math.max(0, ...hits.map(h => h.matched));
  return { hits: hits.filter(h => h.matched === best).sort((a, b) => b.score - a.score), words: ts.flatMap(t => [...t.main, ...t.extra]), partial: best < ts.length };
}
function snippet(text, words) {
  const low = text.toLowerCase();
  const at = Math.min(...words.map(w => { const m = low.search(new RegExp("(^|[^a-z0-9])" + w)); return m < 0 ? 1e9 : m; }));
  const from = at === 1e9 ? 0 : Math.max(0, text.lastIndexOf(" ", Math.max(0, at - 60)));
  return (from ? "… " : "") + text.slice(from, from + 210).trim() + (from + 210 < text.length ? " …" : "");
}
const hi = (s, words) => {
  const re = new RegExp("(^|[^A-Za-z0-9])(" + [...words].sort((a, b) => b.length - a.length).join("|") + ")", "gi");
  let out = "", last = 0, m;
  while ((m = re.exec(s))) { const i = m.index + m[1].length; out += esc(s.slice(last, i)) + "<mark>" + esc(m[2]) + "</mark>"; last = i + m[2].length; }
  return out + esc(s.slice(last));
};
function show(q) {
  if (!q.trim()) { panel.hidden = true; return; }
  const { hits, words, partial } = search(q);
  panel.hidden = false; panel.scrollTop = 0;
  count.textContent = hits.length
    ? `${hits.length} section${hits.length > 1 ? "s" : ""} found` + (hits.length > 30 ? ", best 30 shown" : "") + (partial ? ". No section has every word, so these are the closest." : "")
    : "Nothing found. Try one keyword, such as UPI, void or KPI, or open the Index.";
  list.innerHTML = hits.slice(0, 30).map(({ d }) =>
    `<li><a href="${root}${d.u}"><b>${hi(d.h, words)}</b> <small>${esc(d.t)}</small><br>${hi(snippet(d.x, words), words)}</a></li>`).join("");
}
for (const b of boxes) {
  b.addEventListener("input", () => { for (const o of boxes) if (o !== b) o.value = b.value; show(b.value); });
  b.addEventListener("focus", () => b.value && show(b.value));
  b.addEventListener("keydown", e => {
    const first = list.querySelector("a");
    if (e.key === "Enter" && first && !panel.hidden) first.click();
    if (e.key === "ArrowDown" && first && !panel.hidden) { e.preventDefault(); first.focus(); }
  });
}
list.addEventListener("keydown", e => {
  const li = e.target.closest("li"); if (!li) return;
  const to = e.key === "ArrowDown" ? li.nextElementSibling : e.key === "ArrowUp" ? li.previousElementSibling : null;
  if (to) { e.preventDefault(); to.firstElementChild.focus(); }
});
list.addEventListener("click", () => { panel.hidden = true; });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") panel.hidden = true;
  if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); boxes[0].focus(); }
});
document.addEventListener("click", e => { if (!panel.contains(e.target) && !boxes.includes(e.target)) panel.hidden = true; });
}
