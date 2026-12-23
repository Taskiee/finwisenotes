/* The Ask AI box on the home page. Answers come from /api/ask. */
{
const $ = id => document.getElementById(id);
const form = $("ask-form"), q = $("ask-q"), ins = $("ask-i"), web = $("ask-web"), go = $("ask-go"), msg = $("ask-msg"), out = $("ask-out"), code = $("ask-code");
const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch {} } };
const panel = document.querySelector(".ask"), pick = $("ask-view");
let view = "u", lastError = "";
const showError = () => { if (lastError) msg.textContent = view === "d" || /passcode/i.test(lastError) ? lastError : "That did not work. Try again, or open Disclosed to see why."; };
function setView(v) {
  view = panel.dataset.view = v;
  for (const e of panel.querySelectorAll("[data-u]")) e.textContent = e.dataset[v];
  q.placeholder = v === "d" ? q.dataset.ph : "";
  showError();
}
pick.value = "u"; // always open on the same view, even after a refresh
pick.addEventListener("change", () => setView(pick.value));
const standard = ins.value, turns = [];
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
ins.value = store.get("ask-instructions") ?? standard;
code.value = store.get("ask-passcode") || "";
const size = () => { $("ask-qn").textContent = q.value.length.toLocaleString("en-IN"); $("ask-in").textContent = ins.value.length.toLocaleString("en-IN"); };
size();
q.addEventListener("input", size);
ins.addEventListener("input", () => { size(); store.set("ask-instructions", ins.value === standard ? null : ins.value); });
$("ask-reset").addEventListener("click", () => { ins.value = standard; store.set("ask-instructions", null); size(); ins.focus(); });
q.addEventListener("keydown", e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) { e.preventDefault(); form.requestSubmit(); } });

// Markdown to HTML. Everything is escaped first; only these tags are added.
function md(text, sources) {
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, "$1<em>$2</em>").replace(/`([^`]+)`/g, "$1")
    .replace(/\[(\d+)\]/g, (m, n) => sources[n - 1] ? `<a href="${esc(sources[n - 1].url)}" target="_blank" rel="noopener">[${n}]</a>` : "");
  const cells = l => l.trim().replace(/^\||\|$/g, "").split("|").map(c => inl(c.trim().replace(/<br\s*\/?>/gi, " ")));
  const L = text.replace(/\r/g, "").split("\n"), h = [];
  let i = 0;
  const item = /^(\s*)([-*•]|\d+[.)])\s+(.*)$/;
  while (i < L.length) {
    const l = L[i]; let m;
    if (!l.trim() || /^\s*([-*_])\s*(\1\s*){2,}$/.test(l) || /^\s*```/.test(l)) { i++; continue; }
    if (m = l.match(/^\s*(#{1,6})\s+(.*?)\s*#*$/)) { const t = m[1].length < 3 ? "h3" : "h4"; h.push(`<${t}>${inl(m[2])}</${t}>`); i++; continue; }
    if (l.includes("|") && /^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$/.test(L[i + 1] || "")) {
      const head = cells(l); i += 2; let rows = "";
      while (i < L.length && L[i].includes("|") && L[i].trim()) rows += "<tr>" + cells(L[i++]).map(c => `<td>${c}</td>`).join("") + "</tr>";
      h.push(`<div class="tw"><table><thead><tr>${head.map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table></div>`); continue;
    }
    if (item.test(l)) {
      const stack = []; let s = "";
      while (i < L.length) {
        if (!L[i].trim() && item.test(L[i + 1] || "")) { i++; continue; }
        if (!(m = L[i].match(item))) break;
        const d = m[1].replace(/\t/g, "    ").length, tag = /\d/.test(m[2]) ? "ol" : "ul";
        while (stack.length && d < stack[stack.length - 1].d) s += `</li></${stack.pop().tag}>`;
        const top = stack[stack.length - 1];
        if (!top || d > top.d) { stack.push({ d, tag }); s += tag === "ol" ? `<ol start="${parseInt(m[2])}">` : "<ul>"; }
        else if (top.tag !== tag) { s += `</li></${stack.pop().tag}>`; stack.push({ d, tag }); s += tag === "ol" ? `<ol start="${parseInt(m[2])}">` : "<ul>"; }
        else s += "</li>";
        s += "<li>" + inl(m[3]); i++;
      }
      while (stack.length) s += `</li></${stack.pop().tag}>`;
      h.push(s); continue;
    }
    const p = [];
    while (i < L.length && L[i].trim() && !/^\s*#{1,6}\s/.test(L[i]) && !item.test(L[i]) && !(L[i].includes("|") && /^\s*\|?\s*:?-+/.test(L[i + 1] || ""))) p.push(inl(L[i++].replace(/^\s*>\s?/, "")));
    h.push(`<p>${p.join("<br>") || inl(L[i++])}</p>`);
  }
  return h.join("");
}

async function copy(html, text, btn) {
  const was = btn.textContent;
  let ok = false;
  try { await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([html], { type: "text/html" }), "text/plain": new Blob([text], { type: "text/plain" }) })]); ok = true; }
  catch { try { await navigator.clipboard.writeText(text); ok = true; } catch {} }
  btn.textContent = ok ? "Copied" : "Select the text and copy it";
  setTimeout(() => btn.textContent = was, 2000);
}
const plain = s => s.replace(/^\s*#{1,6}\s+/gm, "").replace(/\*\*(.+?)\*\*/g, "$1").replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/gm, "$1$2");

function add(question, r) {
  const used = r.sources.filter(s => s.cited), rest = r.sources.filter(s => !s.cited);
  const a = document.createElement("article");
  a.tabIndex = -1;
  const links = l => l.map(s => `<li value="${s.n}"><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a><small>${esc(s.url)}</small></li>`).join("");
  a.innerHTML = `<p class="ask-asked">${esc(question)}</p><div class="ask-tools"><button type="button">Copy with links</button><button type="button">Copy answer only</button></div>
<div class="ask-body">${md(r.answer, r.sources)}</div>`
    + (used.length ? `<h4>Web sources</h4><ol class="ask-src">${links(used)}</ol>` : "")
    + (rest.length ? `<details><summary>${rest.length} more web result${rest.length > 1 ? "s" : ""}, not cited</summary><ol class="ask-src">${links(rest)}</ol></details>` : "")
    + (r.notes.length ? `<p class="ask-notes">Related notes: ${r.notes.map(n => `<a href="${esc(n.url)}">${esc(n.title)}</a>`).join(", ")}</p>` : "")
    + `<p class="ask-notes only-d">Written by AI (${esc(r.model)}). Check facts and links before you rely on them.</p>`;
  const [withLinks, only] = a.querySelectorAll(".ask-tools button");
  const body = a.querySelector(".ask-body").innerHTML, bare = body.replace(/\s?<a [^>]*>\[\d+\]<\/a>/g, "");
  const srcText = used.map(s => `[${s.n}] ${s.title}: ${s.url}`).join("\n");
  withLinks.onclick = () => copy(body + (used.length ? "<h4>Sources</h4>" + used.map(s => `<p>[${s.n}] <a href="${esc(s.url)}">${esc(s.title)}</a>: ${esc(s.url)}</p>`).join("") : ""), plain(r.answer) + (srcText ? "\n\nSources\n" + srcText : ""), withLinks);
  only.onclick = () => copy(bare, plain(r.answer).replace(/\s?\[\d+\]/g, ""), only);
  $("ask-empty").hidden = true;
  out.prepend(a);
  a.focus({ preventScroll: true });
  a.scrollIntoView({ block: "start" });
}

let busy = false;
form.addEventListener("submit", async e => {
  e.preventDefault();
  if (busy) return;
  const question = q.value.trim();
  if (!question) { msg.textContent = view === "d" ? "Type a question first." : "The first box is empty."; q.focus(); return; }
  busy = true; go.disabled = true; msg.className = ""; lastError = "";
  const t0 = Date.now(), tick = () => msg.textContent = `${view === "d" ? "Writing the answer" : "Working"}… ${Math.round((Date.now() - t0) / 1000)} s. This can take up to a minute.`;
  tick(); const timer = setInterval(tick, 1000);
  let r, err = "";
  try {
    const res = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question, instructions: ins.value, web: web.checked, passcode: code.value, history: turns.slice(-2) }) });
    r = await res.json().catch(() => null);
    if (!res.ok || !r) {
      err = r?.error || (res.status === 404 ? "This works on the live site only." : "Something went wrong. Try again.");
      if (r?.passcode) { $("ask-codebox").hidden = false; code.focus(); }
    }
  } catch { err = "No connection. Check your internet and try again."; }
  clearInterval(timer); busy = false; go.disabled = false;
  if (err) { msg.className = "ask-err"; lastError = err; showError(); return; }
  store.set("ask-passcode", code.value || null);
  msg.textContent = r.warning || "";
  turns.push({ q: question, a: r.answer });
  add(question, r);
  q.value = ""; size();
});
}
