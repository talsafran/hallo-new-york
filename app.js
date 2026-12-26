{
const $ = id => document.getElementById(id);
const store = { get(k){ try { return localStorage.getItem(k) } catch { return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch {} } };
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
let lang = +(store.get("lang") ?? 1); // German unless the visitor picked English
let loved; try { loved = new Set(JSON.parse(store.get("loved") || "[]")) } catch { loved = new Set() }
const t = x => Array.isArray(x) ? x[lang] : x;
const T = TRIP, all = [...T.stops.flatMap(s => [...s.cards, ...(s.more || [])]), ...T.food];
const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3 15 3 8.8A4.8 4.8 0 0 1 12 6.500 4.800 4.800 0 0 1 21 8.800C21 15 12 20.500 12 20.500Z"/></svg>';
// Widen the last cards so the bottom row of the 4-column grid is always full.
const wideCard = (i, n) => { const r = (n - 5) % 4; return (n === 4 && i === 3) || n > 5 && ((r === 2 && i >= n - 2) || (r === 3 && i === n - 1)); };
const card = ([id, name, text], i, list) => `<li${wideCard(i, list.length) ? ' class="w2"' : ""}><div class="pic"><button class="zoom" data-zoom="${id}" aria-label="${esc(t(T.zoom) + t(name))}"><img src="img/${id}.jpg" alt="" loading="lazy"></button><button class="heart" data-id="${id}" aria-pressed="${loved.has(id)}" aria-label="${esc(t(T.heart) + t(name))}">${heart}</button></div><div><h3>${t(name)}</h3><p>${t(text)}</p></div></li>`;
const feature = f => `<aside class="feature"><img src="img/${f.img}.jpg" alt="${esc(t(f.alt))}" loading="lazy"><div><p class="date">${t(f.when)}</p><h3>${t(f.name)}</h3><p>${t(f.text)}</p><p><b>${t(f.tip)}</b></p><p class="small">${t(f.small)}</p></div></aside>`;
const cards = (list, big) => `<ul class="cards${big ? " big" : ""}">${list.map(card).join("")}</ul>`;

function countdown() {
  const n = new Date(), utc = (y, m, d) => Date.UTC(y, m - 1, d), now = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
  const d = Math.round((utc(...T.start) - now) / 864e5);
  if (d > 1) return [`${d} days to go.`, `Noch ${d} Tage.`][lang];
  if (d === 1) return ["Tomorrow!", "Morgen!"][lang];
  if (now <= utc(...T.end)) return ["You're here!", "Ihr seid da!"][lang];
  return ["What a trip.", "Was für eine Reise."][lang];
}

function wish() {
  const have = all.filter(c => loved.has(c[0]));
  $("wishtext").textContent = t(have.length ? T.wishHave : T.wishEmpty);
  $("wishlist").innerHTML = have.map(c => `<li>${t(c[1])}</li>`).join("");
  $("send").hidden = !have.length;
  $("status").textContent = "";
}

function render() {
  document.documentElement.lang = ["en", "de"][lang];
  document.title = t(T.title);
  $("hero").alt = t(T.heroAlt);
  for (const k of ["prev", "next", "close"]) $(k).setAttribute("aria-label", t(T[k]));
  $("title").textContent = t(T.title);
  $("sub").textContent = t(T.sub) + " " + countdown();
  $("riders").innerHTML = T.riders.map(([l, n, c]) => `<span><i class="b" style="--c:var(${c});font-style:normal">${l}</i>${t(n)}</span>`).join("");
  $("nav").innerHTML = T.stops.map(s => `<a href="#${s.id}">${t(s.name)}</a>`).join("") + `<a href="#eat">${t(T.nav)}</a><button id="lang" lang="${["de", "en"][lang]}">${t(T.other)}</button>`;
  $("main").innerHTML = `<section class="intro wrap"><h2>${t(T.introTitle)}</h2><p>${t(T.intro)}</p>
    <ol class="map">${T.days.map(([s, d, x]) => `<li style="--c:var(${T.stops[s - 1].color})"><b>${t(d)}</b><a href="#${T.stops[s - 1].id}">${t(x)}</a></li>`).join("")}</ol></section>` +
    T.stops.map((s, i) => `<section id="${s.id}" style="--c:var(${s.color})">
      <div class="station"><div class="wrap"><span class="b">${i + 1}</span><div><h2>${t(s.name)}</h2><p>${t(s.when)}</p></div></div></div>
      <img class="wide" src="img/${s.img}.jpg" alt="${esc(t(s.alt))}" loading="lazy">
      <div class="chapter wrap"><p class="lead">${t(s.lead)}</p>
      <ol class="plan">${s.plan.map(([d, h, x]) => `<li><span>${t(d)}</span><b>${t(h)}</b><p>${t(x)}</p></li>`).join("")}</ol></div>${s.feature ? feature(s.feature) : ""}<div class="chapter wrap after">
      ${cards([...s.cards, ...(s.more || [])], true)}${s.note ? `<p class="note">${t(s.note)}</p>` : ""}</div></section>`).join("") +
    `<section class="eat" id="eat"><div class="wrap"><h2>${t(T.eatTitle)}</h2><p class="lead">${t(T.eat)}</p>${cards(T.food, true)}<p class="lead" style="margin-top:36px">${t(T.foodNote)}</p></div></section>
    <section class="wish" id="wish"><div class="wrap"><h2>${t(T.wishTitle)}</h2><p class="lead" id="wishtext"></p><ul id="wishlist"></ul><button id="send">${t(T.send)}</button><p id="status" role="status" style="margin-top:12px"></p></div></section>
    <section class="know wrap"><h2>${t(T.knowTitle)}</h2><dl>${T.know.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl></section>`;
  $("foot").innerHTML = `<div class="wrap"><h2>${t(T.usTitle)}</h2><ul class="us">${T.us.map(([id, name]) => `<li><button class="zoom" data-zoom="${id}" aria-label="${esc(t(T.zoom) + t(name))}"><img src="img/${id}.jpg" alt="" loading="lazy"></button></li>`).join("")}</ul><p class="bye">${t(T.bye)}</p><details><summary>${t(T.credits)}</summary><p>${t(T.creditNote)}</p><ul>${CREDITS.map(([, n, a, l, u, p]) => `<li><a href="${esc(p)}">${esc(n)}</a>, ${esc(a)}, ${u ? `<a href="${esc(u)}">${esc(l)}</a>` : esc(l)}</li>`).join("")}</ul></details></div>`;
  wish();
}

// Photo viewer: steps through every card photo in page order
let at = 0, list = all;
const viewer = $("viewer");
function show(i) {
  at = (i + list.length) % list.length;
  const [id, name, text = ""] = list[at];
  $("big").src = `img/${id}.jpg`; $("big").alt = t(name); $("capname").textContent = t(name); $("captext").textContent = t(text);
}
$("prev").onclick = () => show(at - 1);
$("next").onclick = () => show(at + 1);
$("close").onclick = () => viewer.close();
viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
viewer.onkeydown = e => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); };
let x0 = null;
viewer.addEventListener("touchstart", e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
viewer.addEventListener("touchend", e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1)); });

document.addEventListener("click", async e => {
  const z = e.target.closest(".zoom");
  if (z) { list = z.closest("footer") ? T.us : all; show(list.findIndex(c => c[0] === z.dataset.zoom)); viewer.showModal(); return; }
  const h = e.target.closest(".heart");
  if (h) {
    const id = h.dataset.id, on = !loved.has(id);
    on ? loved.add(id) : loved.delete(id);
    h.setAttribute("aria-pressed", on); store.set("loved", JSON.stringify([...loved])); wish();
  } else if (e.target.id === "lang") {
    lang = 1 - lang; store.set("lang", lang); render(); $("lang").focus();
  } else if (e.target.id === "send") {
    const text = t(T.wishMsg) + "\n" + all.filter(c => loved.has(c[0])).map(c => "❤️ " + t(c[1])).join("\n");
    try {
      if (navigator.share && matchMedia("(pointer:coarse)").matches) await navigator.share({ text });
      else { await navigator.clipboard.writeText(text); $("status").textContent = t(T.copied); }
    } catch (err) { if (err.name !== "AbortError") $("status").textContent = t(T.copyFail); }
  }
});
render();
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
