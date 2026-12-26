{
const $ = id => document.getElementById(id);
const store = { get(k){ try { return localStorage.getItem(k) } catch { return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch {} } };
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
let lang = +(store.get("lang") ?? 1); // German unless the visitor picked English
let loved; try { loved = new Set(JSON.parse(store.get("loved") || "[]")) } catch { loved = new Set() }
const t = x => Array.isArray(x) ? x[lang] : x;
const T = TRIP, all = [...T.stops.flatMap(s => [...s.cards, ...(s.more || []), ...(s.extra ? s.extra.cards : [])]), ...T.food];
const heart = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3 15 3 8.8A4.8 4.8 0 0 1 12 6.500 4.800 4.800 0 0 1 21 8.800C21 15 12 20.500 12 20.500Z"/></svg>';
// Widen the last cards so the bottom row of the 4-column grid is always full.
const wideCard = (i, n) => { const r = (n - 5) % 4; return (n === 4 && i === 3) || n > 5 && ((r === 2 && i >= n - 2) || (r === 3 && i === n - 1)); };
const card = ([id, name, text], i, list) => `<li${wideCard(i, list.length) ? ' class="w2"' : ""}><div class="pic"><button class="zoom" data-zoom="${id}" aria-label="${esc(t(T.zoom) + t(name))}"><img src="img/${id}.jpg" alt="" loading="lazy"></button><button class="heart" data-id="${id}" aria-pressed="${loved.has(id)}" aria-label="${esc(t(T.heart) + t(name))}">${heart}</button></div><div><h3>${t(name)}</h3><p>${t(text)}</p></div></li>`;
const feature = f => `<aside class="feature"><img src="img/${f.img}.jpg" alt="${esc(t(f.alt))}" loading="lazy"><div><p class="date">${t(f.when)}</p><h3>${t(f.name)}</h3><p>${t(f.text)}</p><p><b>${t(f.tip)}</b></p><p class="small">${t(f.small)}</p></div></aside>`;
const cards = (list, big) => `<ul class="cards${big ? " big" : ""}">${list.map(card).join("")}</ul>`;

const bills = x => `<div class="bills"><ul>${x.cards.map(([id, name, text]) => `<li><button class="zoom" data-zoom="${id}" aria-label="${esc(t(T.zoom) + t(name))}"><img src="img/${id}.jpg" alt="" loading="lazy"></button><h4>${t(name)}</h4><p>${t(text)}</p><button class="heart" data-id="${id}" aria-pressed="${loved.has(id)}" aria-label="${esc(t(T.heart) + t(name))}">${heart}</button></li>`).join("")}</ul><p class="small">${t(x.small)}</p></div>`;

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
  $("nav").innerHTML = T.stops.map(s => `<a href="#${s.id}">${t(s.name)}</a>`).join("") + `<a href="#eat">${t(T.nav)}</a>`;
  $("lang").innerHTML = ["<span>🇩🇪</span> DE", "<span>🇺🇸</span> EN"][lang]; $("lang").lang = ["de", "en"][lang]; $("lang").setAttribute("aria-label", t(T.other));
  $("main").innerHTML = `<section class="intro wrap"><h2>${t(T.introTitle)}</h2><p>${t(T.intro)}</p>
    <ol class="map">${T.days.map(([s, d, x]) => `<li style="--c:var(${T.stops[s - 1].color})"><b>${t(d)}</b><a href="#${T.stops[s - 1].id}">${t(x)}</a></li>`).join("")}</ol></section>` +
    T.stops.map((s, i) => `<section id="${s.id}" style="--c:var(${s.color})">
      <div class="station"><div class="wrap"><span class="b">${i + 1}</span><div><h2>${t(s.name)}</h2><p>${t(s.when)}</p></div></div></div>
      <img class="wide" src="img/${s.img}.jpg" alt="${esc(t(s.alt))}" loading="lazy">
      <div class="chapter wrap"><p class="lead">${t(s.lead)}</p>
      <ol class="plan">${s.plan.map(([d, h, x]) => `<li><span>${t(d)}</span><b>${t(h)}</b><p>${t(x)}</p></li>`).join("")}</ol></div>${s.feature ? feature(s.feature) : ""}<div class="chapter wrap after">
      ${cards([...s.cards, ...(s.more || [])], true)}${s.note ? `<p class="note">${t(s.note)}</p>` : ""}${s.extra ? `<div class="extra"><h3>${t(s.extra.title)}</h3><p class="lead">${t(s.extra.lead)}</p>${bills(s.extra)}<p class="note">${t(s.extra.note)}</p></div>` : ""}</div></section>`).join("") +
    `<section class="eat" id="eat"><div class="wrap"><h2>${t(T.eatTitle)}</h2><p class="lead">${t(T.eat)}</p>${cards(T.food, true)}<p class="lead" style="margin-top:36px">${t(T.foodNote)}</p></div></section>
    <section class="route wrap" id="route"><h2>${t(T.mapTitle)}</h2><p class="lead">${t(T.mapLead)}</p><div class="routes"><div id="mapbox"></div><div><ol>${T.route.map((r, i) => `<li style="--c:var(${T.stops[i].color})"><h3><span class="b">${i + 1}</span><a href="#${T.stops[i].id}">${t(T.stops[i].name)}</a></h3><p>${t(r.town)}<br>${t(T.stops[i].when)}</p>${r.side ? `<p class="side">${t(r.side)}</p>` : ""}<p class="drive">🚗&nbsp; <b>${t(r.time)}</b>, ${t(r.far)}</p></li>`).join("")}<li class="end"><h3><span class="b">✈</span>${t(T.mapEnd)}</h3></li></ol><a class="gmaps" href="https://www.google.com/maps/dir/?api=1&origin=Manhattan,NY&destination=Manhattan,NY&waypoints=Nyack,NY%7CIthaca,NY%7CPhoenicia,NY&travelmode=driving" target="_blank" rel="noopener">${t(T.mapOpen)}</a></div></div></section>
    <section class="wish" id="wish"><div class="wrap"><h2>${t(T.wishTitle)}</h2><p class="lead" id="wishtext"></p><ul id="wishlist"></ul><button id="send">${t(T.send)}</button><p id="status" role="status" style="margin-top:12px"></p></div></section>
    <section class="know wrap"><h2>${t(T.knowTitle)}</h2><dl>${T.know.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl></section>`;
  $("foot").innerHTML = `<div class="wrap"><div class="us"><div><h2>${t(T.usTitle)}</h2><p class="hint">${t(T.usHint)}</p><p class="bye">${t(T.bye)}</p></div>
    <div class="stack"><ul class="pile" id="pile">${T.us.map(([id, name], i) => `<li style="--r:${[-3, 4, -6, 2, 6, -2, 5][i % 7]}deg"><img data-src="img/${id}.jpg" alt="${esc(t(name))}" draggable="false"><p>${t(name)}</p></li>`).join("")}</ul>
    <div class="ctl"><button data-pile="-1" aria-label="${t(T.prev)}">${$("prev").innerHTML}</button><span id="count" role="status"></span><button data-pile="1" aria-label="${t(T.next)}">${$("next").innerHTML}</button><button class="enlarge" id="enlarge">${t(T.enlarge)}</button></div></div></div><p class="bye small">${t(T.bye)}</p><details><summary>${t(T.credits)}</summary><p>${t(T.creditNote)}</p><ul>${CREDITS.map(([, n, a, l, u, p]) => `<li><a href="${esc(p)}">${esc(n)}</a>, ${esc(a)}, ${u ? `<a href="${esc(u)}">${esc(l)}</a>` : esc(l)}</li>`).join("")}</ul></details></div>`;
  wish(); layPile(); watchMap();
}

// Route map: Leaflet and the OpenStreetMap tiles load only when the map comes near
let map, mapSeen, leaflet;
const loadLeaflet = () => leaflet ??= new Promise((ok, no) => {
  const base = "https://unpkg.com/leaflet@1.9.4/dist/leaflet";
  const css = Object.assign(document.createElement("link"), { rel: "stylesheet", href: base + ".css", integrity: "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=", crossOrigin: "" });
  const js = Object.assign(document.createElement("script"), { src: base + ".js", integrity: "sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=", crossOrigin: "" });
  let n = 0; css.onload = js.onload = () => ++n === 2 && ok(); css.onerror = js.onerror = no;
  document.head.append(css, js);
});
function watchMap() {
  if (map) { map.remove(); map = null; }
  mapSeen?.disconnect();
  mapSeen = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    mapSeen.disconnect();
    const box = $("mapbox");
    try { await loadLeaflet(); } catch { $("mapbox").innerHTML = `<p>${t(T.mapFail)}</p>`; return; }
    if (box === $("mapbox") && !map) drawMap(box);
  }, { rootMargin: "600px" });
  mapSeen.observe($("mapbox"));
}
function drawMap(box) {
  // One finger scrolls the page on phones; two fingers zoom the map
  map = L.map(box, { scrollWheelZoom: false, dragging: !matchMedia("(pointer:coarse)").matches, zoomControl: false, zoomSnap: .25 });
  L.control.zoom({ position: "bottomleft", zoomInTitle: t(T.mapZoom[0]), zoomOutTitle: t(T.mapZoom[1]) }).addTo(map);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 17, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' }).addTo(map);
  const color = i => getComputedStyle(document.documentElement).getPropertyValue(T.stops[i].color).trim();
  L.polyline(ROUTE["rock-ten"], { color: color(1), weight: 4, dashArray: "2 8" }).addTo(map);
  T.route.forEach((r, i) => {
    L.polyline(ROUTE[r.leg], { color: "#fff", weight: 9 }).addTo(map);
    L.polyline(ROUTE[r.leg], { color: color(i), weight: 5 }).addTo(map).bindTooltip(`${t(r.time)}, ${t(r.far)}`, { sticky: true });
  });
  T.route.forEach((r, i) => L.marker(r.at, { alt: t(T.stops[i].name), icon: L.divIcon({ className: "pin", iconSize: [36, 36], html: `<span class="b" style="--c:var(${T.stops[i].color})">${i + 1}</span>` }) }).addTo(map)
    .bindTooltip(t(T.stops[i].name), { permanent: true, direction: ["left", "left", "top", "top"][i], offset: [[-18, 6], [-18, -6], [0, -18], [0, -18]][i], className: "pinname" })
    .bindPopup(`<b>${t(T.stops[i].name)}</b><br>${t(T.stops[i].when)}`));
  L.circleMarker(T.tenafly.at, { radius: 6, color: "#fff", weight: 2, fillColor: color(1), fillOpacity: 1 }).addTo(map).bindPopup(t(T.tenafly.name));
  map.fitBounds(L.latLngBounds(T.route.map(r => r.at)), { padding: [46, 46] });
}

// Picture pile: the top photo flies off and goes to the bottom
let top = 0, grab = null;
const N = T.us.length, mod = i => (i + N) % N;
function layPile() {
  [...$("pile").children].forEach((li, i) => {
    const d = mod(i - top), img = li.firstChild;
    li.style.setProperty("--d", d); li.style.zIndex = N - d;
    li.classList.toggle("deep", d > 4); li.toggleAttribute("aria-hidden", d > 0); if (d) li.setAttribute("aria-hidden", "true");
    if ((d < 7 || d === N - 1) && !img.src) img.src = img.dataset.src;
  });
  $("count").textContent = `${top + 1} / ${N}`;
  $("enlarge").dataset.zoom = T.us[top][0];
}
function flip(step, dir = 1) {
  const li = $("pile").children[step > 0 ? top : mod(top - 1)];
  li.style.setProperty("--dir", dir);
  if (step > 0) { li.classList.add("out"); top = mod(top + 1); layPile(); setTimeout(() => li.classList.remove("out"), 380); }
  else { li.style.transition = "none"; li.classList.add("out"); top = mod(top - 1); layPile(); li.offsetWidth; li.style.transition = ""; li.classList.remove("out"); }
}
document.addEventListener("pointerdown", e => {
  const li = e.target.closest(".pile li");
  if (!li || e.button || li !== $("pile").children[top]) return;
  grab = { li, x: e.clientX, y: e.clientY }; li.setPointerCapture(e.pointerId);
});
document.addEventListener("pointermove", e => {
  if (!grab) return;
  const dx = e.clientX - grab.x;
  grab.li.style.transition = "none"; grab.li.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
});
const drop = e => {
  if (!grab) return;
  const { li, x, y } = grab, dx = e.clientX - x; grab = null;
  li.offsetWidth; li.style.transition = ""; li.style.transform = "";
  if (e.type === "pointercancel") return;
  if (Math.abs(dx) > 60) flip(1, Math.sign(dx)); else if (Math.hypot(dx, e.clientY - y) < 8) flip(1);
};
document.addEventListener("pointerup", drop);
document.addEventListener("pointercancel", drop);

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
  const z = e.target.closest("[data-zoom]"), p = e.target.closest("[data-pile]");
  if (p) return flip(+p.dataset.pile);
  if (z) { list = z.closest("footer") ? T.us : all; show(list.findIndex(c => c[0] === z.dataset.zoom)); viewer.showModal(); return; }
  const h = e.target.closest(".heart");
  if (h) {
    const id = h.dataset.id, on = !loved.has(id);
    on ? loved.add(id) : loved.delete(id);
    h.setAttribute("aria-pressed", on); store.set("loved", JSON.stringify([...loved])); wish();
  } else if (e.target.closest("#lang")) {
    // Stay at the same spot while the text changes length
    const s = [...document.querySelectorAll("header,main>section,footer")].findIndex(x => x.getBoundingClientRect().bottom > 80);
    const at = () => document.querySelectorAll("header,main>section,footer")[s].getBoundingClientRect(), a = at(), part = (80 - a.top) / a.height;
    lang = 1 - lang; store.set("lang", lang); render();
    const b = at(); scrollBy({ top: b.top + part * b.height - 80, behavior: "instant" });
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
