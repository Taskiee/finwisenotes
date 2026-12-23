/* Theme menu. The saved choice is applied by the small script in each page's <head>. */
{
const root = document.documentElement, menu = document.querySelector(".theme");
const now = { mode: root.dataset.theme || "light", accent: root.dataset.accent || "teal" };
for (const i of menu.querySelectorAll("input")) {
  i.checked = now[i.name] === i.value;
  i.addEventListener("change", () => {
    const attr = i.name === "mode" ? "theme" : "accent", plain = i.value === "light" || i.value === "teal";
    if (plain) delete root.dataset[attr]; else root.dataset[attr] = i.value;
    try { plain ? localStorage.removeItem("site-" + attr) : localStorage.setItem("site-" + attr, i.value); } catch {}
  });
}
document.addEventListener("click", e => { if (!menu.contains(e.target)) menu.open = false; });
menu.addEventListener("keydown", e => { if (e.key === "Escape") { menu.open = false; menu.querySelector("summary").focus(); } });
}
