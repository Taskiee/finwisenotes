"""Builds the site from content/*.md.   pip install markdown   then   python build.py"""
import re, json, html, pathlib, markdown
R = pathlib.Path(__file__).parent
SITE = "Finwise Notes"
esc = html.escape
strip = lambda h: re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", h))).strip()
inline = lambda s: re.sub(r"^<p>|</p>$", "", markdown.markdown(s))
slugify = lambda s: re.sub(r"[^a-z0-9]+", "-", strip(s).lower()).strip("-")

def block(m):
    kind, title, rows = m[1], m[2].strip(), [[c.strip() for c in l.split("|")] for l in m[3].strip().splitlines()]
    cap = f"<figcaption>{esc(title)}</figcaption>" if title else ""
    if kind in ("flow", "loop"):
        body = "<ol class=flow>" + "".join(f"<li><b>{inline(a)}</b>{inline(b)}</li>" for a, b in rows) + "</ol>"
        if kind == "loop": body += "<p class=loopback>and the cycle repeats</p>"
        return f"\n\n<figure class=d>{cap}{body}</figure>\n\n"
    if kind == "matrix":
        return f"\n\n<figure class=d>{cap}<div class=mx>" + "".join(f"<div><b>{a}</b><small>{b}</small><br>{c}</div>" for a, b, c in rows) + "</div></figure>\n\n"
    return "\n\n<dl class=outline>" + "".join(f"<div><dt>{inline(a)}</dt><dd>{inline(b)}</dd></div>" for a, b in rows) + "</dl>\n\n"

pages = []
for f in sorted((R / "content").glob("*.md")):
    for part in re.split(r"^=== ", f.read_text(encoding="utf8"), flags=re.M)[1:]:
        head, body = part.split("\n", 1)
        slug, sess, title, group, summ = [x.strip() for x in head.split(" | ")]
        src = re.search(r"^Sources: (.+)$", body, re.M)[1]
        body = re.sub(r"^Sources: .+$", "", body, flags=re.M)
        body = re.sub(r"^::: (\w+)(.*)\n([\s\S]*?)^:::$", block, body, flags=re.M)
        body = re.sub(r"(?m)^(?=- |1\. )(?<!\n\n)", "", body)
        h = markdown.markdown(body, extensions=["tables", "sane_lists"])
        h = re.sub(r"<table>([\s\S]*?)</table>", lambda m: f'<div class="tw{" wide" if m[1].split("</thead>")[0].count("<th>") > 3 else ""}"><table>{m[1]}</table></div>', h)
        secs = []
        def hid(m):
            i = slugify(m[1]); secs.append((i, strip(m[1]))); return f'<h2 id="{i}">{m[1]}</h2>'
        h = re.sub(r"<h2>(.*?)</h2>", hid, h)
        h = h.replace("<p>", "<p class=lead>", 1)
        pages.append(dict(slug=slug, sess=sess, title=title, group=group, summ=summ, src=src, html=h, secs=secs, url=f"topics/{slug}.html"))
groups = list(dict.fromkeys(p["group"] for p in pages))
gid = slugify
blurb = {"Fintech foundations": "What changed, and who it threatens.", "Platforms and institutional voids": "Why platforms scale and markets fail.",
 "Payments": "Rails, security and new forms of money.", "InsurTech": "The insurance value chain, rebuilt.", "Lending and regulation": "New credit models and their rules.",
 "Current topics 2026": "What changed after the readings were written.",
 "Business analysis": "Sessions 10 to 18, with worked examples.", "Answer guides": "Turn knowledge into marks.", "Reference": "Figures and definitions."}

NAV = [("Home", "index.html"), ("Index", "topic-index.html"), ("Answer guide", "topics/answer-structure.html"), ("Current topics", "topic-index.html#current-topics-2026"), ("Questions", "topics/question-bank.html"), ("Key figures", "topics/key-figures.html"), ("Glossary", "topics/glossary.html"), ("Disclosure demo", "index.html#ask")]
MODES = [("light", "Light"), ("dark", "Dark"), ("night", "Night"), ("auto", "Auto")]
ACCENTS = [("teal", "Teal"), ("blue", "Blue"), ("green", "Green"), ("plum", "Plum"), ("sand", "Sand")]
radios = lambda name, opts: "".join(f'<label><input type="radio" name="{name}" value="{v}"><span{" class=sw data-sw=" + v if name == "accent" else ""}>{n}</span></label>' for v, n in opts)
THEME = f'<details class="theme"><summary>Theme</summary><div class="theme-box"><fieldset><legend>Mode</legend>{radios("mode", MODES)}</fieldset><fieldset><legend>Colour</legend>{radios("accent", ACCENTS)}</fieldset></div></details>'
# Runs before the page is drawn, so the saved theme does not flash
EARLY = '<script>try{for(const k of["theme","accent"]){const v=localStorage.getItem("site-"+k);if(v)document.documentElement.dataset[k]=v}}catch{}</script>'
def shell(title, desc, main, url, root="", scripts=""):
    nav = "".join(f'<a href="{root}{u}"{" aria-current=page" if u == url else ""}>{n}</a>' for n, u in NAV)
    return f"""<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)}</title><meta name="claude:search" content="{esc(desc)}"><meta name="description" content="{esc(desc)}">
{EARLY}<link rel="stylesheet" href="{root}assets/style.css"></head>
<body data-root="{root}"><a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="wrap bar"><a class="brand" href="{root}index.html">{SITE}</a><nav class="main" aria-label="Main">{nav}</nav>
<div class="find"><input type="search" id="q" aria-label="Search all topics" placeholder="Search topics" autocomplete="off"></div>{THEME}</div>
<div id="results" hidden><div class="wrap"><p id="count" role="status"></p><ul></ul></div></div></header>
<main id="main">{main}</main>
<footer><div class="wrap"><p>Student study notes for the course Fintech and the Platform Economy. Summaries are in our own words; check the original readings before quoting.</p><p><a href="{root}topic-index.html">Index of all topics</a></p></div></footer>
<script src="{root}assets/search-index.js"></script><script src="{root}assets/search.js"></script><script src="{root}assets/theme.js"></script>{scripts}</body></html>"""

for i, p in enumerate(pages):
    prev, nxt = pages[i-1] if i else None, pages[i+1] if i+1 < len(pages) else None
    src = "General business analysis knowledge, following the structure of the BABOK Guide. No course reading for this session was supplied, so check terms against your class material." if p["src"] == "general" else inline(p["src"])
    toc = "".join(f'<a href="#{a}">{esc(b)}</a>' for a, b in p["secs"])
    pn = "".join([f'<a href="{prev["slug"]}.html">Previous: {esc(prev["title"])}</a>' if prev else "", f'<a href="{nxt["slug"]}.html">Next: {esc(nxt["title"])}</a>' if nxt else ""])
    main = f"""<div class="pagehead"><div class="wrap"><p class="crumb"><a href="../topic-index.html">Index</a> / <a href="../topic-index.html#{gid(p['group'])}">{esc(p['group'])}</a> / {esc(p['sess'])}</p><h1>{esc(p['title'])}</h1><p>{esc(p['summ'])}</p></div></div>
<div class="wrap page"><article>{p['html']}<p class="src">Sources: {src}</p><div class="pn">{pn}</div></article><nav class="toc" aria-label="On this page"><b>On this page</b>{toc}</nav></div>"""
    (R / p["url"]).write_text(shell(f"{p['title']} | {SITE}", p["summ"], main, p["url"], "../"), encoding="utf8")

item = lambda p: f'<li><a href="{p["url"]}">{esc(p["title"])}</a><p>{esc(p["summ"])}</p></li>'
home = """<div class="hero"><div class="wrap"><div><h1>Fintech, platforms and business analysis, explained</h1>
<p>Clear notes on all 18 sessions and the latest developments: how each model works, what the evidence says and how to build an answer on it.</p>
<div class="find"><input type="search" id="q2" aria-label="Search all topics" placeholder="Try UPI, institutional voids, KPI" autocomplete="off"></div>
<p><a href="topic-index.html">Browse the full index</a></p></div>
<figure class="rails"><figcaption>UPI carries India's payments. RTGS carries the money.</figcaption>
<div class="lab">Share of transactions</div><div class="stack-bar"><span class="c1" style="width:85.6%"><b>86%</b>UPI</span><span class="c3" style="width:14.4%"><b>14%</b>Others</span></div>
<div class="lab">Share of value</div><div class="stack-bar"><span class="c1" style="width:9.5%"><b>9%</b>UPI</span><span class="c2" style="width:68.4%"><b>68%</b>RTGS</span><span class="c3" style="width:22.1%"><b>22%</b>Others</span></div>
<small>FY 2025–26. Calculated from RBI Payment System Indicators. RTGS is about 0.1% of transactions, included in Others. <a href="topics/payments-in-india.html">Read why</a></small></figure></div></div>
<div class="start"><div class="wrap"><h2>Preparing an answer?</h2><p>Start with <a href="topics/answer-structure.html">how to structure a 20-mark answer</a>, see it applied in the <a href="topics/worked-answer.html">worked answer</a>, then practise with the <a href="topics/question-bank.html">question bank</a>. For recent examples, open the <a href="topics/current-affairs-timeline.html">2020 to 2026 timeline</a>.</p></div></div>
<div class="wrap groups">""" + "".join(f'<section><div><h2>{esc(g)}</h2><p>{blurb[g]}</p></div><ul>{"".join(item(p) for p in pages if p["group"] == g)}</ul></section>' for g in groups) + "</div>"
home = home.replace("<b>9%</b>UPI", "<b>9.5</b>UPI").replace("Share of value<", "Share of value (%)<").replace("<b>68%</b>", "<b>68.4</b>").replace("<b>22%</b>", "<b>22.1</b>").replace("Share of transactions<", "Share of transactions (%)<").replace("<b>86%</b>", "<b>85.6</b>").replace("<b>14%</b>", "<b>14.4</b>")
# Ask AI box: edit the starting instructions here
ASK = """Write a complete exam answer for an MBA fintech course.

Structure: a short introduction with a definition and a clear position; the core concept or framework; how it works, as a flow (A → B → C); the application in India or a relevant market; benefits; limitations and risks; one real company example; specific recommendations; and a conclusion that answers the question directly.

Match the command word. Evaluate needs criteria and a judgement. Analyse needs cause and effect. Discuss needs both sides.

Use numbered headings, short paragraphs and simple English. Add one comparison table only if it helps. Use recent figures with their dates and cite web sources.

Length: 900 to 1,100 words for 20 marks, or 450 to 550 words for 10 marks. If no marks are given, treat it as 20 marks."""
# Two views of one tool. data-u is the undisclosed wording, data-d the disclosed wording, .only-d shows in the disclosed view only.
# The demo line under the answer box stays visible in both views, so visitors always know that AI writes the text.
home += f"""<section id="ask" class="wrap" aria-label="Disclosure demo">
<div class="ask" data-view="u"><div class="only-d"><h2></h2>
<p class="ask-sub">Paste a question to get a written answer, based on these notes and a live web search, with links.</p></div>
<form id="ask-form"><div class="ask-row only-d"><label for="ask-q">Your question</label><small><span id="ask-qn">0</span> / 6,000</small></div>
<textarea id="ask-q" maxlength="6000" aria-label="First box" data-ph="Paste the full question or case here, with the marks"></textarea>
<details id="ask-set"><summary data-u="Settings" data-d="Settings">Settings</summary><div class="ask-row"><label class="ask-hint" for="ask-i" data-u="This browser remembers your changes." data-d="Replace this with your own prompt. This browser remembers it.">This browser remembers your changes.</label><small><span id="ask-in">0</span> / 6,000</small></div>
<textarea id="ask-i" maxlength="6000">{esc(ASK)}</textarea>
<div class="ask-act"><label class="ask-check"><input type="checkbox" id="ask-web" checked>Search the web</label><button type="button" id="ask-reset" data-u="Reset" data-d="Reset instructions">Reset</button></div></details>
<div id="ask-codebox" hidden style="margin-top:16px"><label for="ask-code">Passcode</label><input type="password" id="ask-code" autocomplete="off"></div>
<div class="ask-act"><button id="ask-go" data-u="Post" data-d="Get answer">Post</button><p id="ask-msg" role="status"></p></div></form>
<div class="ask-answer"><h3 class="only-d"></h3><div class="ask-box"><p id="ask-empty" class="only-d">Your answer will appear here, with buttons to copy it.</p><div id="ask-out"></div></div></div>
<p class="ask-notes only-d"></p>
<div class="demo-bar"><p></p><label><select id="ask-view"><option value="u" selected>Undisclosed</option><option value="d">Disclosed</option></select></label></div>
</div></section>"""
(R / "index.html").write_text(shell(SITE, "Study notes on fintech, platforms, payments, InsurTech, lending, regulation and business analysis, with keyword search, a linked topic index and guides to structuring exam answers.", home, "index.html", scripts='<script src="assets/ask.js"></script>'), encoding="utf8")

idx = f'<div class="pagehead"><div class="wrap"><h1>Index</h1><p>Every topic and section. Select a title for the page, or a section to go straight to it.</p><div class="jump">' + "".join(f'<a href="#{gid(g)}">{esc(g)}</a>' for g in groups) + '</div></div></div><div class="wrap idx">'
for g in groups:
    idx += f'<h2 id="{gid(g)}">{esc(g)}</h2><div class="cols">' + "".join(f'<div class="item"><a href="{p["url"]}">{esc(p["title"])}</a><span>{esc(p["sess"])}</span><ul>' + "".join(f'<li><a href="{p["url"]}#{a}">{esc(b)}</a></li>' for a, b in p["secs"]) + "</ul></div>" for p in pages if p["group"] == g) + "</div>"
(R / "topic-index.html").write_text(shell(f"Index | {SITE}", "Index of every topic and section, with links.", idx + "</div>", "topic-index.html"), encoding="utf8")

S = []
for p in pages:
    parts = re.split(r'<h2 id="([^"]+)">(.*?)</h2>', p["html"])
    S.append(dict(u=p["url"], t=p["group"], h=p["title"], x=p["summ"] + " " + strip(parts[0])))
    for a, b, c in zip(parts[1::3], parts[2::3], parts[3::3]): S.append(dict(u=f'{p["url"]}#{a}', t=p["title"], h=strip(b), x=strip(c)))
(R / "assets/search-index.js").write_text("window.SEARCH_INDEX = [\n" + ",\n".join(json.dumps(s, ensure_ascii=False) for s in S) + "\n];\n", encoding="utf8")
(R / "api/_notes.json").write_text(json.dumps(S, ensure_ascii=False), encoding="utf8")
print(len(pages), "topic pages,", len(S), "searchable sections")
