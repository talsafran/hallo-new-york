{
const $ = id => document.getElementById(id);
const store = { get(k){ try { return localStorage.getItem(k) } catch { return null } }, set(k,v){ try { localStorage.setItem(k,v) } catch {} } };
const esc = s => String(s).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
let lang = +(store.get("lang") ?? 1); // German unless the visitor picked English
const t = x => Array.isArray(x) ? x[lang] : x;
const T = TRIP, all = [...T.stops.flatMap(s => [...s.cards, ...(s.more || []), ...(s.extra ? s.extra.cards : [])]), ...T.food];
// Widen the last cards so the bottom row of the 4-column grid is always full.
const wideCard = (i, n) => { if (n === 3) return i > 0; const r = (n - 5) % 4; return (n === 4 && i === 3) || n > 5 && ((r === 2 && i >= n - 2) || (r === 3 && i === n - 1)); };
const watch = (url, name) => url ? `<a class="watch" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(t(T.watch) + ": " + t(name))}">▶&nbsp; ${t(T.watch)}</a>` : "";
const card = ([id, name, text, url], i, list) => `<li${wideCard(i, list.length) ? ` class="w2${list.length === 3 ? " three" : ""}"` : ""}><div class="pic"><button class="zoom" data-zoom="${id}" aria-label="${esc(t(T.zoom) + t(name))}"><img src="img/${id}.jpg" alt="" loading="lazy"></button></div><div><h3>${t(name)}</h3><p>${t(text)}</p>${watch(url, name)}</div></li>`;
const feature = f => `<aside class="feature" id="wedding"><img src="img/${f.img}.jpg" alt="${esc(t(f.alt))}" loading="lazy"><div><p class="date">${t(f.when)}</p><h3>${t(f.name)}</h3><p>${t(f.text)}</p><p><b>${t(f.tip)}</b></p><p class="small">${t(f.small)}</p></div></aside>`;
const cards = (list, big) => `<ul class="cards${big ? " big" : ""}">${list.map(card).join("")}</ul>`;

const flights = f => `<div class="flights"><h3>✈️&nbsp; ${t(f.who)}</h3><ul>${f.legs.map(([day, from, dep, to, arr, info]) => `<li><p class="day">${t(day)}</p><p class="leg"><span><b>${t(dep)}</b>${t(from)}</span><i aria-hidden="true">→</i><span><b>${t(arr)}</b>${t(to)}</span></p><p>${t(info)}</p></li>`).join("")}</ul></div>`;
const bills = x => `<div class="bills"><ul>${x.cards.map(([id, name, text, url]) => `<li><button class="zoom" data-zoom="${id}" aria-label="${esc(t(T.zoom) + t(name))}"><img src="img/${id}.jpg" alt="" loading="lazy"></button><h4>${t(name)}</h4><p>${t(text)}</p>${watch(url, name)}</li>`).join("")}</ul></div>`;

const wineries = x => `<div class="wine" id="wine"><div class="pour"><img src="img/whitewine.jpg" alt="${esc(t(x.alt))}" loading="lazy"><div><h3>${t(x.about)}</h3><p>${t(x.intro)}</p><dl>${x.facts.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl></div></div>
    <div class="wrap taste"><img src="img/lakes.svg?v=2" alt="${esc(t(x.mapAlt))}" loading="lazy">
    <ol>${x.list.map(([id, name, logo, text, url], i) => `<li><span class="b">${i + 1}</span><a href="${esc(url)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="img/wineries/${logo}?v=2" alt="" loading="lazy"></a><p><b>${t(name)}</b>${t(text)}</p><a class="visit" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(t(T.visit) + ": " + t(name))}">${t(T.visit)}&nbsp;↗</a></li>`).join("")}</ol></div></div>`;

// Static maps. The edges [west, south, east, north] must match the two pictures.
const STATE = [-80, 40.35, -71.7, 45.2], CLOSE = [-77.25, 40.5, -72.7, 42.9];
const merc = lat => Math.asinh(Math.tan(lat * Math.PI / 180)) * 180 / Math.PI;
const place = ([lat, lng], [w, s, e, n]) => [(lng - w) / (e - w) * 100, (merc(n) - merc(lat)) / (merc(n) - merc(s)) * 100];
const spot = p => { const [x, y] = place(p, CLOSE); return `left:${x.toFixed(2)}%;top:${y.toFixed(2)}%`; };
function maps() {
  // Sizes in % of the figure width; the lines run from the box on the state map to the close-up
  const ratio = ([w, s, e, n]) => (e - w) / (merc(n) - merc(s)), sw = 38, cw = 58, sh = sw / ratio(STATE), H = cw / ratio(CLOSE), off = (H - sh) / 2;
  const [x, y0] = place([CLOSE[3], CLOSE[2]], STATE), y1 = place([CLOSE[1], CLOSE[2]], STATE)[1];
  const line = (y, to) => `<path d="M${x / 100 * sw} ${off + y / 100 * sh}L${100 - cw} ${to}"/>`;
  return `<figure class="maps"><svg viewBox="0 0 100 ${H}" aria-hidden="true">${line(y0, 0)}${line(y1, H)}</svg>
    <div class="state"><img src="img/map-state.svg" alt="${esc(t(T.mapAlt[0]))}" loading="lazy"><b>${t(T.mapState)}</b></div>
    <div class="closeup"><img src="img/map-route.svg" alt="${esc(t(T.mapAlt[1]))}" loading="lazy">
    ${T.spots.map(([p, icon, name, side]) => `<span class="spot ${side}" style="${spot(p)}"><i>${icon}</i><em>${t(name)}</em></span>`).join("")}
    ${T.route.map((r, i) => `<a class="spot stop ${["r", "r", "br", "tl"][i]}" href="#${T.stops[i].id}" style="${spot(r.at)};--c:var(${T.stops[i].color})"><i class="b">${i + 1}</i><em>${t(T.stops[i].name)}</em></a>`).join("")}</div>
    <figcaption>${T.spots.map(([, icon, name]) => `<span>${icon} ${t(name)}</span>`).join("")}</figcaption></figure>`;
}

function countdown() {
  const n = new Date(), utc = (y, m, d) => Date.UTC(y, m - 1, d), now = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate());
  const d = Math.round((utc(...T.start) - now) / 864e5);
  if (d > 1) return [`${d} days to go.`, `Noch ${d} Tage.`][lang];
  if (d === 1) return ["Tomorrow!", "Morgen!"][lang];
  if (now <= utc(...T.end)) return ["You're here!", "Ihr seid da!"][lang];
  return ["What a trip.", "Was für eine Reise."][lang];
}

function render() {
  document.documentElement.lang = ["en", "de"][lang];
  document.title = t(T.title);
  $("hero").alt = t(T.heroAlt);
  for (const k of ["prev", "next", "close"]) $(k).setAttribute("aria-label", t(T[k]));
  $("title").textContent = t(T.title);
  $("sub").textContent = t(T.sub) + " " + countdown();
  $("riders").innerHTML = T.riders.map(([l, n, c]) => `<span><i class="b" style="--c:var(${c});font-style:normal">${l}</i>${t(n)}</span>`).join("");
  const link = (id, sign, name, color) => `<a href="#${id}"><b${color ? ` style="background:var(${color})"` : ""} aria-hidden="true">${sign}</b>${t(name)}</a>`;
  $("nav").innerHTML = `<div>${T.stops.map((s, i) => link(s.id, i + 1, s.name, s.color)).join("")}</div>` + T.nav.map(g => `<div>${g.map(x => link(...x)).join("")}</div>`).join("");
  $("menu").setAttribute("aria-label", t(T.menu));
  $("lang").innerHTML = ["<span>🇩🇪</span> DE", "<span>🇺🇸</span> EN"][lang]; $("lang").lang = ["de", "en"][lang]; $("lang").setAttribute("aria-label", t(T.other));
  $("main").innerHTML = `<section class="intro wrap"><h2>${t(T.introTitle)}</h2><p>${t(T.intro)}</p>
    <ol class="map">${T.overview.map(([name, x], i) => `<li style="--c:var(${T.stops[i].color})"><h3><a href="#${T.stops[i].id}">${t(name)}</a></h3><b>${t(T.stops[i].when)}</b><p>${t(x)}</p></li>`).join("")}</ol></section>` +
    T.stops.map((s, i) => `<section id="${s.id}" style="--c:var(${s.color})">
      <div class="station"><div class="wrap"><span class="b">${i + 1}</span><div><h2>${t(s.name)}</h2><p>${t(s.when)}</p></div></div></div>
      <img class="wide" src="img/${s.img}.jpg" alt="${esc(t(s.alt))}" loading="lazy">
      <div class="chapter wrap"><p class="lead">${t(s.lead)}</p>${s.feature ? `</div>${feature(s.feature)}<div class="chapter wrap">` : ""}
      <ol class="plan">${s.plan.map(([d, h, x]) => `<li><span>${t(d)}</span><b>${t(h)}</b><p>${t(x)}</p></li>`).join("")}</ol></div><div class="chapter wrap after">
      ${cards([...s.cards, ...(s.more || [])], true)}${s.note ? (s.ask ? `<details class="note"><summary>${t(s.ask)}</summary><p>${t(s.note)}</p></details>` : `<p class="note">${t(s.note)}</p>`) : ""}${s.extra ? `<div class="extra" id="broadway"><h3>${t(s.extra.title)}</h3><p class="lead">${t(s.extra.lead)}</p>${bills(s.extra)}</div>` : ""}</div>${s.wine ? wineries(s.wine) : ""}</section>`).join("") +
    `<section class="eat" id="eat"><div class="wrap"><h2>${t(T.eatTitle)}</h2><p class="lead">${t(T.eat)}</p>${cards(T.food, true)}<p class="lead" style="margin-top:36px">${t(T.foodNote)}</p></div></section>
    <section class="route wrap" id="route"><h2>${t(T.mapTitle)}</h2><p class="lead">${t(T.mapLead)}</p>${maps()}<ol class="stops">${T.route.map((r, i) => `<li style="--c:var(${T.stops[i].color})"><h3><span class="b">${i + 1}</span><a href="#${T.stops[i].id}">${t(T.stops[i].name)}</a></h3><p>${t(r.town)}<br>${t(T.stops[i].when)}</p>${r.side ? `<p>${t(r.side)}</p>` : ""}<p class="drive">🚗&nbsp; ${T.stops[i + 1] ? t(T.mapNext) + t(T.stops[i + 1].name) : t(T.mapHome)}<br><b>${t(r.time)}</b>, ${t(r.far)}</p></li>`).join("")}</ol><p class="home">✈️&nbsp; ${t(T.mapEnd)}</p></section>
    <section class="know wrap" id="know"><h2>${t(T.knowTitle)}</h2><dl>${T.know.map(([a, b]) => `<div><dt>${t(a)}</dt><dd>${t(b)}</dd></div>`).join("")}</dl><div id="flights">${T.flights.map(flights).join("")}</div></section>`;
  $("foot").innerHTML = `<div class="wrap"><div class="us"><div><h2>${t(T.usTitle)}</h2><p class="hint">${t(T.usHint)}</p><p class="bye">${t(T.bye)}</p></div>
    <div class="stack"><ul class="pile" id="pile">${T.us.map(([id, name], i) => `<li style="--r:${[-3, 4, -6, 2, 6, -2, 5][i % 7]}deg"><img data-src="img/${id}.jpg" alt="${esc(t(name))}" draggable="false"><p>${t(name)}</p></li>`).join("")}</ul>
    <div class="ctl"><button data-pile="-1" aria-label="${t(T.prev)}">${$("prev").innerHTML}</button><span id="count" role="status"></span><button data-pile="1" aria-label="${t(T.next)}">${$("next").innerHTML}</button><button class="enlarge" id="enlarge">${t(T.enlarge)}</button></div></div></div><p class="bye small">${t(T.bye)}</p><details><summary>${t(T.credits)}</summary><p>${t(T.creditNote)}</p><ul>${CREDITS.map(([, n, a, l, u, p]) => `<li><a href="${esc(p)}">${esc(n)}</a>, ${esc(a)}, ${u ? `<a href="${esc(u)}">${esc(l)}</a>` : esc(l)}</li>`).join("")}</ul></details></div>`;
  layPile();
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
  const [id, name, text = "", url] = list[at];
  $("big").src = `img/${id}.jpg`; $("big").alt = t(name); $("capname").textContent = t(name); $("captext").textContent = t(text); if (url) $("captext").insertAdjacentHTML("beforeend", "<br>" + watch(url, name));
}
$("prev").onclick = () => show(at - 1);
$("next").onclick = () => show(at + 1);
$("close").onclick = () => viewer.close();
viewer.onclick = e => { if (e.target === viewer) viewer.close(); };
viewer.onkeydown = e => { if (e.key === "ArrowLeft") show(at - 1); if (e.key === "ArrowRight") show(at + 1); };
let x0 = null;
viewer.addEventListener("touchstart", e => { x0 = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
viewer.addEventListener("touchend", e => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 50) show(at + (d < 0 ? 1 : -1)); });

// The menu folds away behind a button
const menu = open => { $("menu").setAttribute("aria-expanded", open); $("nav").classList.toggle("open", open); };
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("nav").classList.contains("open")) { menu(false); $("menu").focus(); } });
document.addEventListener("click", e => {
  if (e.target.closest("#menu")) return menu(!$("nav").classList.contains("open"));
  if (!e.target.closest("#lang")) menu(false);
  const z = e.target.closest("[data-zoom]"), p = e.target.closest("[data-pile]");
  if (p) return flip(+p.dataset.pile);
  if (z) { list = z.closest("footer") ? T.us : all; show(list.findIndex(c => c[0] === z.dataset.zoom)); viewer.showModal(); return; }
  if (e.target.closest("#lang")) {
    // Stay at the same spot while the text changes length
    const s = [...document.querySelectorAll("header,main>section,footer")].findIndex(x => x.getBoundingClientRect().bottom > 80);
    const at = () => document.querySelectorAll("header,main>section,footer")[s].getBoundingClientRect(), a = at(), part = (80 - a.top) / a.height;
    lang = 1 - lang; store.set("lang", lang); render();
    const b = at(); scrollBy({ top: b.top + part * b.height - 80, behavior: "instant" });
  }
});
render();
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

// The family drifts through the sky. A cut-out of the statue lies on top, so everyone passes behind her.
{
  const N = 7, box = $("sky"), hero = $("hero"), still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const lane = [.5, .05, .85, .3, .68, .12, .95], speed = [26, -19, 22, -28, 17, -23, 30];
  const LONG = { spin: 2, zoom: 4, pop: 3, party: 3 }; let bag = [], mouse = null, over = null;
  const heads = lane.map((l, i) => { const e = new Image(); e.alt = ""; e.src = `img/heads/${i + 1}.webp?v=2`; $("heads").append(e);
    return { e, l, v: speed[i], p: (i * 3 % N + .5) / N, f: i * 2.1, d: 0 }; });
  let W, H, h, top, low, statue, on = false, last = 0, clock = 0;
  const bubble = $("shout"); let who = null, under = false, next = 7, until = 0, words = [];
  const say = (o, key, time) => {
    who = o; until = clock + time; under = o.top < top + h * .9;
    bubble.textContent = t(T.tricks[key]); bubble.classList.add("on");
  };
  // a head that pops turns out to be full of snacks
  const crumbs = (x, y) => {
    for (let i = 0; i < 16; i++) {
      const c = document.createElement("span"), a = i / 16 * Math.PI * 2, R = h * (1 + Math.random() * 1.6);
      c.textContent = ["🥯", "🍕", "🍷", "🍄", "🥞"][i % 5]; c.style.fontSize = h * .42 + "px"; $("heads").append(c);
      const at = (px, py, s, r) => `translate(${x + px - h * .21}px,${y + py - h * .21}px) rotate(${r}deg) scale(${s})`;
      c.animate([{ transform: at(0, 0, .2, 0) }, { transform: at(Math.cos(a) * R, Math.sin(a) * R, 1, 200), offset: .35, easing: "ease-in" },
        { transform: at(Math.cos(a) * R * 1.3, Math.sin(a) * R + h * 4, .8, 500), opacity: 0 }], { duration: 1700, easing: "ease-out" }).onfinish = () => c.remove();
    }
  };
  // Easter egg: click a head
  const near = e => { const b = box.getBoundingClientRect(), x = e.clientX - b.left, y = e.clientY - b.top, d = o => Math.hypot(o.px + o.e.offsetWidth / 2 - x, o.py + h / 2 - y);
    const o = heads.reduce((a, b) => d(a) < d(b) ? a : b); return d(o) < Math.max(30, h * .65) ? o : null; };
  if (!still) {
    box.addEventListener("pointermove", e => { if (e.pointerType === "mouse") mouse = { clientX: e.clientX, clientY: e.clientY }; });
    box.addEventListener("pointerleave", () => { mouse = null; });
    box.addEventListener("click", e => {
      const o = near(e); if (!o || o.trick) return;
      if (!bag.length) bag = Object.keys(LONG).sort(() => Math.random() - .5);
      o.trick = bag.pop(); o.t0 = clock; o.burst = false;
      if (o.trick === "party") o.minis = Array.from({ length: 6 }, () => $("heads").appendChild(o.e.cloneNode()));
      if (o.trick !== "pop") say(o, o.trick, LONG[o.trick] * .8);
    });
  }
  // is there empty sky for a bubble above (or below) this head?
  const room = (o, below) => {
    const a = below ? o.top + h : o.top - h * .5 - 34, b = a + h * .5 + 34;
    return a >= top - 8 && !heads.some(q => q !== o && Math.abs(q.x - o.x) < h * 1.7 && q.top < b && q.top + h > a);
  };
  const shout = () => {
    if (!who && clock > next) {
      // only someone upright, fully in view and not behind the statue
      const free = heads.filter(o => !o.trick && o.x > h * .3 && o.x < W - h * 1.4 && Math.abs(o.x + h * .5 - statue) > h * 1.3 && Math.abs(o.turn) < 20 && (room(o, false) || room(o, true)));
      if (!free.length) return;
      if (!words.length) words = [...T.shouts].sort(() => Math.random() - .5);
      who = free[Math.random() * free.length | 0]; under = !room(who, false); until = clock + 2.4;
      bubble.textContent = t(words.pop()); bubble.classList.add("on");
    }
    if (!who) return;
    const grow = h * (who.s - 1) / 2, w = bubble.offsetWidth, bh = bubble.offsetHeight, mid = who.px + who.e.offsetWidth / 2;
    const left = Math.max(8, Math.min(W - w - 8, mid - w * .35));
    bubble.classList.toggle("under", under);
    bubble.style.setProperty("--tail", Math.max(16, Math.min(w - 16, mid - left)) + "px");
    bubble.style.transform = `translate(${left}px,${under ? who.py + h + grow + 18 : Math.max(2, who.py - grow - bh - 18)}px)`;
    if (clock > until) bubble.classList.remove("on");
    if (clock > until + .3) { who = null; next = clock + 11 + Math.random() * 7; }
  };
  const measure = () => {
    W = box.clientWidth; H = box.clientHeight;
    const k = Math.max(W / 1800, H / 1200), [px, py] = getComputedStyle(hero).objectPosition.split(" ").map(parseFloat);
    const X = x => (W - 1800 * k) * px / 100 + x * k, Y = y => (H - 1200 * k) * py / 100 + y * k;
    h = Math.max(42, Math.min(62, W * .043)); statue = X(858);
    top = 8; low = Math.max(top + h * .6, Y(500) - h);
    for (const o of heads) o.e.style.height = h + "px";
  };
  const draw = dt => {
    clock += dt;
    const span = Math.max(W + h * 2.4, N * h * 1.35);
    for (const o of heads) {
      const dir = Math.sign(o.v), size = W / 1280 * .4 + .6;
      const x = o.x = o.p * span - h * 1.2, out = (x + h * .5 - statue) * dir / h; // 0 = right behind her
      const peek = 1 - .86 * Math.exp(-(((out - .62) / .2) ** 2));            // slows down for a look around the corner
      // under the mouse: slow down, grow and wiggle, as a hint to click
      o.hov = (o.hov || 0) + ((o === over && !o.trick ? 1 : 0) - (o.hov || 0)) * Math.min(1, dt * 10);
      if (!o.trick) o.p = (o.p + o.v * size * peek * (1 - .85 * o.hov) * dt / span + 1) % 1;
      const lane = top + (low - top) * o.l, push = heads.reduce((s, q) => {     // make room instead of covering a face
        const near = 1 - Math.abs(q.x - x) / (h * 1.5), gap = lane + o.d - q.y;
        return q === o || !(near > 0) || Math.abs(gap) > h * 1.05 ? s : s + Math.sign(gap || o.v) * near * (h * 1.05 - Math.abs(gap));
      }, 0);
      o.d += (push * 4 - o.d * .6) * dt;
      o.d = Math.max(top - lane, Math.min(low + h * .35 - lane, o.d)); o.y = lane + o.d;
      const y = o.top = o.y + Math.sin(clock * .8 + o.f) * h * .06;
      const flip = Math.max(0, (clock * .045 + o.f * .37) % 1 - .88) / .12;   // now and then a slow somersault
      const turn = o.turn = Math.sin(clock * .6 + o.f * 2) * 11 + (1 - peek) * dir * 14 + dir * 360 * flip * flip * (3 - 2 * flip);
      let dx = 0, dy = 0, spin = Math.sin(clock * 16) * 9 * o.hov, s = 1 + .28 * o.hov;
      if (o.trick) {
        const T = clock - o.t0, q = Math.min(1, T / LONG[o.trick]), hump = Math.sin(q * Math.PI), ease = q * q * (3 - 2 * q);
        if (o.trick === "spin") { spin = 360 * 6 * ease; s = 1 + .7 * hump; dy = -h * .5 * hump; }
        if (o.trick === "zoom") {                       // blows up, then lets go like a balloon
          const p = Math.max(0, (q - .2) / .8), wild = Math.sin(p * Math.PI);
          s = p ? 1 + .9 * (1 - p) ** 3 - .45 * wild : 1 + 4.5 * q + Math.sin(T * 50) * .05;
          const X2 = W / 2 - h / 2 + Math.sin(p * 21) * (W / 2 - h), Y2 = (top + low) / 2 + Math.sin(p * 29 + 1) * (low - top) / 2;
          dx = (X2 - x) * wild; dy = (Y2 - y) * wild; spin = 360 * 7 * p;
        }
        if (o.trick === "pop") {
          if (T < .7) s = 1 + T * 2 + Math.sin(T * 60) * .06;
          else { if (!o.burst) { o.burst = true; crumbs(x + o.e.offsetWidth / 2, y + h / 2); say(o, "pop", 1.2); }
            const b = Math.max(0, T - 1.9); s = b ? 1 - Math.exp(-b * 6) * Math.cos(b * 16) : 0; }
        }
        if (o.trick === "party") { s = 1 + .25 * Math.abs(Math.sin(T * 7)); spin = Math.sin(T * 7) * 14;
          o.minis.forEach((m, i) => { const a = i * Math.PI / 3 + q * 9, R = h * 1.5 * Math.min(1, hump * 1.6);
            m.style.transform = `translate(${x + Math.cos(a) * R}px,${y + Math.sin(a) * R}px) rotate(${-q * 720}deg) scale(${.5 * Math.min(1, hump * 3)})`; }); }
        if (q >= 1) { o.minis?.forEach(m => m.remove()); o.trick = o.minis = null; dx = dy = spin = 0; s = 1; }
      }
      o.px = x + dx; o.py = y + dy; o.s = s;
      o.e.style.transform = `translate(${o.px}px,${o.py}px) rotate(${turn + spin}deg) scale(${s})`;
    }
    over = mouse && near(mouse); box.style.cursor = over ? "pointer" : "";
    if (on) shout();
  };
  const loop = now => { if (!on) return; draw(Math.min(.05, (now - last) / 1000)); last = now; requestAnimationFrame(loop); };
  measure(); for (let i = 0; i < 90; i++) draw(1 / 30);
  new ResizeObserver(() => { measure(); draw(0); }).observe(box);
  if (!still) new IntersectionObserver(([x]) => { if (x.isIntersecting && !on) { on = true; last = performance.now(); requestAnimationFrame(loop); } else if (!x.isIntersecting) on = false; }).observe(box);
}
}
