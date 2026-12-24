/* וילת אתרוג, אשלים | אתר לדוגמה
   הטקסטים והתמונות מהמודעה ב-Weekend */

const photo = (k) => `img/photos/${k}.webp`;
const thumb = (k) => `img/thumbs/${k}.webp`;

// ---------- הגדרות ----------
const BIZ = {
  key: "etrog-villa",
  phone: "052-393-0066",   // המספר בכפתור הוואטסאפ של המודעה
  wa: "972523930066",
  name: "וילת אתרוג",
  place: "דרך האתרוג 46, אשלים",   // כשיש מיקום מדויק: להוסיף lat ו-lng
};

// שם קובץ: [רוחב, גובה, כיתוב לפי מה שרואים בתמונה]
const PHOTOS = {
  "house": [1200, 900, "הבית והחצר"],
  "terrace": [1200, 900, "פינת האוכל מתחת לפרגולה"],
  "terrace-2": [1200, 900, "השולחן בחצר"],
  "terrace-3": [1200, 900, "המנגל ופינת האוכל בחוץ"],
  "terrace-4": [1200, 900, "השולחן והפרגולה מקרוב"],
  "terrace-5": [1200, 900, "פינת ישיבה קטנה בחצר"],
  "door": [1200, 900, "הכניסה לבית"],
  "pool": [1200, 900, "הבריכה בחצר"],
  "pool-2": [1200, 900, "הבריכה על הדשא"],
  "pool-3": [1200, 900, "הבריכה ליד הבית"],
  "above": [1200, 900, "שולחן האוכל מלמעלה"],
  "hall": [1200, 900, "פינת האוכל, והמטבח והסלון מאחוריה"],
  "hall-2": [1200, 900, "שולחן האוכל והמדרגות"],
  "hall-3": [1200, 900, "פינת האוכל ליד המטבח"],
  "living": [1200, 900, "הסלון עם קיר החלונות העגול"],
  "living-2": [1200, 900, "הסלון והטלוויזיה"],
  "living-3": [1200, 900, "מהסלון לפינת האוכל"],
  "stairs": [1200, 900, "המדרגות לקומה השנייה"],
  "books": [1200, 900, "פינת הספרים"],
  "kitchen": [1200, 900, "המטבח"],
  "kitchen-2": [1200, 900, "האי במטבח"],
  "kitchen-3": [1200, 900, "המטבח פתוח לפינת האוכל"],
  "lounge": [1200, 900, "פינת ישיבה נוספת"],
  "lounge-2": [1200, 900, "פינת הישיבה הנוספת והטלוויזיה"],
  "kitchen-4": [1200, 900, "מטבח נוסף"],
  "nook": [1200, 900, "שולחן קטן ליד החלון"],
  "kids": [1200, 900, "חדר הילדים"],
  "kids-2": [1200, 900, "המשחקים בחדר הילדים"],
  "room": [1200, 900, "חדר שינה עם מיטה זוגית ומיטת יחיד"],
  "room-2": [1200, 900, "חדר שינה עם חדר רחצה"],
  "room-3": [1200, 900, "חדר שינה עם מיטה נוספת"],
  "room-4": [1200, 900, "חדר שינה"],
  "room-5": [1200, 900, "חדר שינה עם מיטת עץ"],
  "room-6": [1200, 900, "חדר שינה עם מיטה זוגית ומיטת יחיד"],
  "room-7": [1200, 900, "חדר שינה עם כורסה"],
  "bath": [1200, 900, "חדר רחצה אדום ושחור"],
  "bath-2": [1200, 900, "האמבטיה"],
  "bath-3": [1200, 900, "חדר רחצה עם משטח ירוק"],
  "bath-4": [1200, 900, "חדר רחצה עם אמבטיה"],
};

// הגלריה: [שם, קבוצה]
const GALLERY = [
  ["terrace", "out"], ["above", "in"], ["room", "rooms"], ["house", "out"], ["living", "in"],
  ["kids", "rooms"], ["hall-2", "in"], ["bath", "rooms"], ["pool", "out"], ["kitchen-2", "in"],
  ["terrace-4", "out"], ["room-3", "rooms"], ["lounge", "in"], ["stairs", "in"], ["terrace-3", "out"],
  ["kitchen", "in"], ["bath-3", "rooms"], ["room-2", "rooms"], ["hall", "in"], ["door", "out"],
  ["books", "in"], ["pool-2", "out"], ["living-3", "in"], ["room-5", "rooms"], ["kids-2", "rooms"],
  ["hall-3", "in"], ["terrace-2", "out"], ["kitchen-4", "in"], ["bath-2", "rooms"], ["room-6", "rooms"],
  ["nook", "in"], ["kitchen-3", "in"], ["terrace-5", "out"], ["lounge-2", "in"], ["room-7", "rooms"],
  ["pool-3", "out"], ["living-2", "in"], ["room-4", "rooms"], ["bath-4", "rooms"],
];
const GAL_TABS = [["all", "הכל"], ["out", "החצר"], ["in", "בתוך הבית"], ["rooms", "חדרים"]];
const REVIEWS = [
  [
    "הדס",
    "פברואר 2026",
    "היינו 9 מבוגרים ו 5 ילדים, הבית מרווח ומותאם לגדולים ולקטנים."
  ],
  [
    "אסתר",
    "ינואר 2025",
    "יש מקום לכל אחד, ויחד למשפחה גדולה!"
  ],
  [
    "עמוס",
    "דצמבר 2024",
    "היה מצויין, וילה נוחה מרווחת ומצוידת היטב.."
  ],
  [
    "רותי",
    "אוקטובר 2024",
    "נוח מאוד למשפחות גדולות ולחברים שרוצים יחד"
  ]
];

// ---------- עזרים ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (text) => `https://wa.me/${BIZ.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pic = (k, size = "") => { const [w, h, c] = PHOTOS[k]; return `<img src="${thumb(k)}" width="${w}" height="${h}" alt="${esc(c)}" loading="lazy" ${size}>`; };

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach((a) => { a.href = "tel:" + BIZ.phone.replace(/-/g, ""); });
const WHERE = BIZ.lat ? `${BIZ.lat},${BIZ.lng}` : encodeURIComponent(BIZ.place);
$("#waze").href = `https://waze.com/ul?${BIZ.lat ? "ll" : "q"}=${WHERE}&navigate=yes`;
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${WHERE}`;

// ---------- the opening: a few photos that fade into each other ----------
(() => {
  const hero = $(".hero"), imgs = $$(".slides img"), nav = $(".dots"), HOLD = 5500, FADE = 1500;
  let cur = 0, want = 0, z = 1, timer = 0, stopped = reduce, seen = true;
  nav.innerHTML = imgs.map((im, i) => `<button type="button" data-i="${i}" aria-label="${esc(im.alt)}"></button>`).join("")
    + (reduce ? "" : `<button type="button" class="hold"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M9 6v12M15 6v12"/><path class="p2" d="M9 6.500v11l8.500-5.500z"/></svg></button>`);
  const hold = $(".hold", nav), dots = $$("[data-i]", nav);
  const mark = (n) => dots.forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  const load = (n) => { const im = imgs[n]; if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } return im.decode().catch(() => {}); };
  const settle = () => { z = 1; imgs.forEach((im, i) => { im.style.zIndex = i === cur ? 1 : 0; im.classList.toggle("on", i === cur); i === cur ? im.removeAttribute("aria-hidden") : im.setAttribute("aria-hidden", "true"); }); };
  const go = async (n) => {
    want = n; clearTimeout(timer);
    await load(n);
    if (want !== n) return;
    mark(n);
    if (n !== cur) {
      cur = n; const im = imgs[n];
      im.style.zIndex = ++z; im.classList.add("on");       // the new photo fades in over the old one
      if (!reduce) await im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE, easing: "ease-in-out" }).finished;
      if (cur !== n) return;
      settle();
    }
    next();
  };
  const next = () => {
    clearTimeout(timer);
    if (stopped || !seen || document.hidden) return;
    const n = (cur + 1) % imgs.length; load(n);
    timer = setTimeout(() => go(n), HOLD);
  };
  const label = () => { if (hold) { hold.setAttribute("aria-label", stopped ? "המשך החלפת התמונות" : "עצירת החלפת התמונות"); hold.classList.toggle("off", stopped); } };
  nav.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b === hold) { stopped = !stopped; label(); next(); } else go(+b.dataset.i);
  });
  let x0 = null, y0 = 0;
  hero.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) go((want + (dx > 0 ? 1 : -1) + imgs.length) % imgs.length);
  });
  document.addEventListener("visibilitychange", next);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; next(); }).observe(hero);
  mark(0); settle(); label();
})();

// ---------- header + drawer ----------
const io = new IntersectionObserver(([e]) => document.body.classList.toggle("past-hero", !e.isIntersecting), { rootMargin: "-120px 0px 0px" });
io.observe($(".hero h1"));
const drawer = $(".drawer");
const openDrawer = (o) => { drawer.classList.toggle("open", o); document.body.classList.toggle("no-scroll", o); $(".burger").setAttribute("aria-expanded", o); if (o) $(".drawer .x").focus(); };
$(".burger").onclick = () => openDrawer(true);
$(".drawer .x").onclick = () => { openDrawer(false); $(".burger").focus(); };
drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("a")) openDrawer(false); });
addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if (drawer.classList.contains("open")) openDrawer(false); closeLb(); });

// ---------- a frame with photos that change ----------
const frame = (box, onShow, enter = (im) => im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease" })) => {
  let list = [], at = 0, z = 0;
  const show = async (n) => {
    const me = ++z; at = (n + list.length) % list.length;
    const [w, h, c] = PHOTOS[list[at]], im = new Image(w, h);
    onShow(c, at, list.length);
    im.alt = c; im.src = photo(list[at]);
    await im.decode().catch(() => {});
    if (me !== z) return;
    const old = $$("img", box); box.prepend(...old, im);
    if (old.length && !reduce) await enter(im, box).finished;
    old.forEach((o) => o.remove());
  };
  box.addEventListener("click", (e) => {
    const d = e.target.closest("[data-d]"), zoom = e.target.closest(".zoom");
    if (d) show(at + +d.dataset.d); else if (zoom) openLb(list, at, zoom);
  });
  let x0 = null, y0 = 0;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5 && list.length > 1) show(at + (dx > 0 ? 1 : -1)); });
  return (l) => { list = l; const s = $(".steps", box); if (s) s.hidden = l.length < 2; show(0); };
};
const near = (el, fn) => new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); fn(); } }, { rootMargin: "700px" }).observe(el);

$$("[data-open]").forEach((b) => (b.onclick = () => openLb(b.dataset.open.split(","), 0, b)));

// ---------- reviews ----------
if ($(".revs")) $(".revs").innerHTML = REVIEWS.map(([n, d, t]) => `<blockquote><p>${esc(t)}</p><footer><b>${esc(n)}</b> <span>${esc(d)}</span></footer></blockquote>`).join("");

// ---------- gallery + lightbox ----------
const gal = $(".gal"), FIRST = 10, tabs = $(".gallery .gal-tabs"), moreBtn = $("#more");
let shown = [], expanded = false;
tabs.innerHTML = GAL_TABS.map(([id, t], i) => `<button type="button" data-tab="${id}" aria-pressed="${i === 0}">${t}</button>`).join("");
const drawGal = (tab) => {
  shown = GALLERY.filter((g) => tab === "all" || g[1] === tab).map(([k]) => k);
  const cut = expanded || tab !== "all" ? shown.length : FIRST;
  gal.innerHTML = shown.map((k, i) => `<button type="button" data-i="${i}" ${i >= cut ? "hidden" : ""} aria-label="הגדלה: ${esc(PHOTOS[k][2])}">${pic(k)}</button>`).join("");
  moreBtn.parentElement.hidden = cut >= shown.length;
};
tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$("button", tabs).forEach((x) => x.setAttribute("aria-pressed", x === b)); drawGal(b.dataset.tab); });
moreBtn.onclick = () => { expanded = true; $$(".gal [hidden]").forEach((b) => (b.hidden = false)); moreBtn.parentElement.hidden = true; };
drawGal("all");
gal.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) openLb(shown, +b.dataset.i, b); });

const lb = $(".lb"), lbImg = $(".lb img"), lbCap = $(".lb figcaption");
let lbList = [], li = 0, lbFrom = null;
function showLb(n) { li = (n + lbList.length) % lbList.length; const k = lbList[li]; lbImg.src = photo(k); lbImg.alt = PHOTOS[k][2]; lbCap.textContent = `${PHOTOS[k][2]} (${li + 1} מתוך ${lbList.length})`; }
function openLb(list, i, from) { lbList = list; lbFrom = from; showLb(i); lb.classList.add("open"); document.body.classList.add("no-scroll"); $(".lb .x").focus(); }
function closeLb() { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); document.body.classList.remove("no-scroll"); lbFrom && lbFrom.focus(); }
$(".lb .x").onclick = closeLb;
$(".lb .pv").onclick = () => showLb(li - 1);
$(".lb .nx").onclick = () => showLb(li + 1);
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") closeLb(); });
addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") showLb(li + 1); if (e.key === "ArrowRight") showLb(li - 1); });
let lx = null;
lb.addEventListener("touchstart", (e) => (lx = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => { if (lx === null) return; const dx = e.changedTouches[0].clientX - lx; if (Math.abs(dx) > 40) showLb(li + (dx > 0 ? 1 : -1)); lx = null; });

// ---------- date picker for the contact form (opens on click) ----------
const DAY = 864e5;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const parse = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
const heDate = (d) => d.split("-").reverse().join(".");
(() => {
  const dp = $(".dp"), root = $(".dp-box", dp), months = $(".cal-months", root), sum = $(".cal-sum", root);
  const ok = $(".dp-ok", root), clr = $(".cal-clear", root);
  const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  const now = new Date(), first = iso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const last = iso(Date.UTC(now.getFullYear() + 1, now.getMonth(), now.getDate()));
  let y = +first.slice(0, 4), m = +first.slice(5, 7) - 1, cin = null, cout = null, lastFocus, closeT;
  const count = () => (innerWidth <= 700 ? 1 : 2);
  const monthHtml = (yy, mm) => {
    const start = Date.UTC(yy, mm, 1), days = new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate(), pad = new Date(start).getUTCDay();
    let h = `<div class="cal-m"><h3>${MONTHS[mm]} ${yy}</h3><div class="cal-g"><b>א</b><b>ב</b><b>ג</b><b>ד</b><b>ה</b><b>ו</b><b>ש</b>${"<span></span>".repeat(pad)}`;
    for (let i = 0; i < days; i++) {
      const d = iso(start + i * DAY), cls = [], out = d < first || d > last;
      const canOut = cin && !cout && d > cin;
      if (out) cls.push("off");
      if (canOut) cls.push("can-out");
      if (d === cin) cls.push("cin"); if (d === cout) cls.push("cout");
      if (cin && cout && d > cin && d < cout) cls.push("mid");
      h += `<button type="button" data-d="${d}" class="${cls.join(" ")}" ${out ? "disabled" : ""} aria-label="${heDate(d)}" aria-pressed="${d === cin || d === cout}">${i + 1}${d === cin ? "<em>הגעה</em>" : d === cout ? "<em>עזיבה</em>" : ""}</button>`;
    }
    return h + "</div></div>";
  };
  const fill = () => {
    $("#cin").value = cin || ""; $("#cout").value = cout || "";
    $$(".date-field").forEach((b) => {
      const v = b.dataset.dp === "cin" ? cin : cout;
      $("span", b).textContent = v ? heDate(v) : "בחרו תאריך";
      b.classList.toggle("has", !!v);
    });
  };
  const draw = () => {
    let h = "", yy = y, mm = m;
    for (let k = 0; k < count(); k++) { h += monthHtml(yy, mm); mm++; if (mm > 11) { mm = 0; yy++; } }
    months.innerHTML = h;
    $(".cal-prev", root).disabled = `${y}-${String(m + 1).padStart(2, "0")}` <= first.slice(0, 7);
    $(".cal-next", root).disabled = `${yy}-${String(mm + 1).padStart(2, "0")}` > last.slice(0, 7);
    const n = cin && cout ? (parse(cout) - parse(cin)) / DAY : 0;
    sum.innerHTML = !cin ? "" : !cout ? `הגעה: <b>${heDate(cin)}</b>, בחרו תאריך עזיבה`
      : `הגעה: <b>${heDate(cin)}</b>, עזיבה: <b>${heDate(cout)}</b>, ${n === 1 ? "לילה אחד" : n + " לילות"}`;
    ok.hidden = !(cin && cout); clr.hidden = !cin;
    const stIn = $(".st-in", root), stOut = $(".st-out", root);
    stIn.className = "st-in " + (cin ? "done" : "now");
    stOut.className = "st-out " + (cout ? "done" : cin ? "now" : "");
    $("small", stIn).textContent = cin ? heDate(cin) : "בחרו יום";
    $("small", stOut).textContent = cout ? heDate(cout) : cin ? "עכשיו בחרו יום" : "בחרו יום";
    root.classList.toggle("picking-out", !!(cin && !cout));
  };
  const open = (which, from) => {
    lastFocus = from; clearTimeout(closeT);
    if (which === "cin" && cin && cout) { cin = null; cout = null; }   // start over from the arrival day
    if (which === "cout" && cin) cout = null;
    const at = (which === "cout" && cin) || cin || first;
    y = +at.slice(0, 4); m = +at.slice(5, 7) - 1;
    draw(); fill();
    dp.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => dp.classList.add("open"));
    $(".dp-x", root).focus();
  };
  const close = () => {
    clearTimeout(closeT);
    if (cin && !cout) { cin = null; fill(); }   // an arrival day alone is not kept
    dp.classList.remove("open"); if ($(".bk").hidden) document.body.classList.remove("no-scroll");
    setTimeout(() => (dp.hidden = true), 250);
    lastFocus && lastFocus.focus();
  };
  $$(".date-field").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); open(b.dataset.dp, b); }));
  // the label text above each field opens it too
  $$(".form .lbl").forEach((l) => l.addEventListener("click", (e) => { if (!e.target.closest(".date-field")) $(".date-field", l).click(); }));
  months.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-d]"); if (!b || b.disabled) return;
    const d = b.dataset.d;
    if (cin && !cout && d > cin) { cout = d; fill(); draw(); closeT = setTimeout(close, 900); }
    else { cin = d; cout = null; fill(); draw(); const st = $(".st-out", root); st.classList.remove("pulse"); void st.offsetWidth; st.classList.add("pulse"); }
  });
  months.addEventListener("mouseover", (e) => {
    const b = e.target.closest("button[data-d]");
    $$(".pv", months).forEach((x) => x.classList.remove("pv"));
    if (!b || !cin || cout || !b.classList.contains("can-out")) return;
    $$("button[data-d]", months).forEach((x) => { if (x.dataset.d > cin && x.dataset.d <= b.dataset.d) x.classList.add("pv"); });
  });
  months.addEventListener("mouseleave", () => $$(".pv", months).forEach((x) => x.classList.remove("pv")));
  const step = (k) => { m += k * count(); while (m > 11) { m -= 12; y++; } while (m < 0) { m += 12; y--; } draw(); };
  $(".cal-prev", root).onclick = () => step(-1);
  $(".cal-next", root).onclick = () => step(1);
  clr.onclick = () => { clearTimeout(closeT); cin = null; cout = null; fill(); draw(); };
  ok.onclick = close;
  $(".dp-x", root).onclick = close;
  dp.addEventListener("click", (e) => { if (e.target === dp) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !dp.hidden) close(); });
  let w = innerWidth; addEventListener("resize", () => { if ((w <= 700) !== (innerWidth <= 700)) { w = innerWidth; if (!dp.hidden) draw(); } });
})();

// ---------- "בדיקת זמינות" opens the same form in a dialog ----------
(() => {
  const bk = $(".bk"), box = $(".bk-box", bk), form = $(".form-box"), home = $(".form-home");
  let from = null;
  const open = (a) => {
    from = a;
    home.style.minHeight = home.offsetHeight + "px";       // the page keeps its height while the form is away
    box.appendChild(form);
    bk.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => bk.classList.add("open"));
    $(".bk-x", bk).focus();
  };
  const close = () => {
    if (bk.hidden) return;
    bk.classList.remove("open"); document.body.classList.remove("no-scroll");
    setTimeout(() => { bk.hidden = true; home.appendChild(form); home.style.minHeight = ""; }, 250);
    from && from.focus();
  };
  $$("[data-book]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); open(a); }));
  $(".bk-x", bk).onclick = close;
  bk.addEventListener("click", (e) => { if (e.target === bk) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && $(".dp").hidden) close(); });
})();

// ---------- form -> WhatsApp ----------
$(".form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [`שלום, אשמח לבדוק זמינות ב${BIZ.name}`];
  if (f.get("villa")) lines.push("וילה: " + f.get("villa"));
  if (f.get("name")) lines.push("שם: " + f.get("name"));
  if (f.get("cin")) lines.push(`תאריכים: ${heDate(f.get("cin"))}${f.get("cout") ? " עד " + heDate(f.get("cout")) : ""}`);
  if (f.get("adults")) lines.push("מבוגרים: " + f.get("adults"));
  if (f.get("kids")) lines.push("ילדים: " + f.get("kids"));
  if (f.get("msg")) lines.push(f.get("msg"));
  open(waLink(lines.join("\n")), "_blank", "noopener");
});

// ---------- cookie notice ----------
(() => {
  const c = $(".cookie"), KEY = BIZ.key + "-cookies";
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  document.body.classList.add("cookie-open");
  setTimeout(() => { c.hidden = false; requestAnimationFrame(() => c.classList.add("in")); }, 1200);
  const close = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} c.classList.remove("in"); document.body.classList.remove("cookie-open"); setTimeout(() => (c.hidden = true), 400); };
  $(".ok", c).onclick = () => close("yes");
  $(".no", c).onclick = () => close("no");
})();

// ---------- accessibility ----------
const a11y = $(".a11y");
$(".a11y-btn").onclick = () => { const o = a11y.classList.toggle("open"); $(".a11y-btn").setAttribute("aria-expanded", o); };
$$(".a11y [data-cls]").forEach((b) => (b.onclick = () => { const on = document.body.classList.toggle(b.dataset.cls); b.setAttribute("aria-pressed", on); }));


// ---------- the bar gets a line under it after the opening ----------
new IntersectionObserver(([e]) => $(".head").classList.toggle("solid", !e.isIntersecting), { rootMargin: "-110px 0px 0px" }).observe($(".hero"));

// runs once the part is near, and then again with every scroll
const follow = (el, fn) => near(el, () => { let due = 0; const go = () => { due = due || requestAnimationFrame(() => { due = 0; fn(); }); }; addEventListener("scroll", go, { passive: true }); addEventListener("resize", go); fn(); });

// ---------- air hockey: you against the house, first to five ----------
(() => {
  const box = $(".ah"), cv = $("canvas", box), go = $(".ah-go", box), c = cv.getContext("2d");
  const B = 520, PR = 26, MR = 46, G = 92, WIN = 5;               // width of the table, puck, mallet, half a goal
  let L = 1000, tall = false, k = 1, w = 0, h = 0, on = false, seen = true, last = 0, stuck = 0, me = 0, it = 0;
  const puck = { x: 0, y: 0, vx: 0, vy: 0 }, mine = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 }, home = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 };
  // the long side is x: your goal is at the right end of a wide table and at the bottom of a tall one
  const size = () => {
    const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1); w = r.width; h = r.height; if (!w) return;
    cv.width = w * d; cv.height = h * d; const t = h > w, l = t ? (h / w) * B : (w / h) * B;
    if (t !== tall || Math.abs(l - L) > 2) { tall = t; L = l; place(1); }
    k = (tall ? w : h) / B; c.setTransform(d, 0, 0, d, 0, 0); draw();
  };
  const place = (dir) => {
    Object.assign(puck, { x: L / 2 + dir * L * 0.12, y: B / 2, vx: 0, vy: 0 });
    Object.assign(mine, { x: L - 120, y: B / 2, vx: 0, vy: 0, tx: L - 120, ty: B / 2 }); Object.assign(home, { x: 120, y: B / 2, vx: 0, vy: 0 });
  };
  const S = (x, y) => (tall ? [y * k, x * k] : [x * k, y * k]), disc = (x, y, r, col) => { const [a, b] = S(x, y); c.beginPath(); c.arc(a, b, r * k, 0, 7); c.fillStyle = col; c.fill(); };
  const line = (x1, y1, x2, y2) => { c.beginPath(); c.moveTo(...S(x1, y1)); c.lineTo(...S(x2, y2)); c.stroke(); };
  const mallet = (m, a, b) => { disc(m.x + 3, m.y + 7, MR, "rgba(40,50,20,.22)"); disc(m.x, m.y, MR, a); disc(m.x, m.y, MR * 0.8, b); disc(m.x, m.y, MR * 0.42, a); };
  const draw = () => {
    c.clearRect(0, 0, w, h); c.fillStyle = "#f8fbf2"; c.fillRect(0, 0, w, h);
    c.fillStyle = "rgba(31,74,36,.13)"; const g = 40; for (let x = g / 2; x < L; x += g) for (let y = g / 2; y < B; y += g) { const [a, b] = S(x, y); c.fillRect(a - 1, b - 1, 2, 2); }
    c.lineWidth = 5 * k; c.strokeStyle = "#e08a74"; line(L / 2, 0, L / 2, B);
    for (const [x, r] of [[L / 2, 78], [0, 150], [L, 150]]) { const [a, b] = S(x, B / 2); c.beginPath(); c.arc(a, b, r * k, 0, 7); c.stroke(); }
    c.lineWidth = 16 * k; c.strokeStyle = "#1c3320"; line(0, B / 2 - G, 0, B / 2 + G); line(L, B / 2 - G, L, B / 2 + G);
    mallet(home, "#2f6b35", "#4f9152"); mallet(mine, "#b8503c", "#d9745f");
    // the puck is an etrog
    disc(puck.x + 2, puck.y + 5, PR, "rgba(60,50,0,.25)"); disc(puck.x, puck.y, PR, "#dba800"); disc(puck.x, puck.y, PR * 0.86, "#f6cc12");
    const [a, b] = S(puck.x, puck.y); c.save(); c.translate(a, b); c.rotate(-0.6); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(8 * k, -12 * k, 21 * k, 0); c.quadraticCurveTo(8 * k, 12 * k, 0, 0); c.fillStyle = "#3f8a3a"; c.fill(); c.restore();
  };
  const move = (m, max, dt) => { const dx = m.tx - m.x, dy = m.ty - m.y, d = Math.hypot(dx, dy), s = Math.min(1, (max * dt) / (d || 1)); m.vx = (dx * s) / dt; m.vy = (dy * s) / dt; m.x += dx * s; m.y += dy * s; };
  const hit = (m) => {
    const dx = puck.x - m.x, dy = puck.y - m.y, d = Math.hypot(dx, dy) || 1, r = PR + MR; if (d >= r) return;
    const nx = dx / d, ny = dy / d; puck.x = m.x + nx * r; puck.y = m.y + ny * r;
    const v = (puck.vx - m.vx) * nx + (puck.vy - m.vy) * ny; if (v < 0) { puck.vx -= 1.75 * v * nx; puck.vy -= 1.75 * v * ny; }
    const s = Math.hypot(puck.vx, puck.vy), M = 1250; if (s > M) { puck.vx *= M / s; puck.vy *= M / s; }
  };
  const score = (won) => {
    won ? me++ : it++; $(".s-me", box).textContent = me; $(".s-it", box).textContent = it; place(won ? -1 : 1);
    if (me >= WIN || it >= WIN) { on = false; box.classList.remove("on"); go.textContent = me > it ? "ניצחתם! עוד משחק" : "הבית ניצח. עוד משחק"; }
  };
  const step = (dt) => {
    // the house: guards its goal, and goes for the puck when it is on its side
    const near = puck.x < L * 0.5, soft = Math.min(B - MR, Math.max(MR, puck.y));
    home.tx = near && puck.vx < 420 ? Math.max(MR, Math.min(L * 0.44, puck.x - (puck.x > home.x ? 0 : 90))) : 110; home.ty = near ? soft : B / 2 + (soft - B / 2) * 0.55;
    move(home, near ? 430 : 300, dt); move(mine, 2600, dt); hit(home); hit(mine);
    puck.x += puck.vx * dt; puck.y += puck.vy * dt; const f = Math.pow(0.72, dt); puck.vx *= f; puck.vy *= f;
    if (puck.y < PR) { puck.y = PR; puck.vy = Math.abs(puck.vy) * 0.92; } if (puck.y > B - PR) { puck.y = B - PR; puck.vy = -Math.abs(puck.vy) * 0.92; }
    if (Math.abs(puck.y - B / 2) < G - 8) { if (puck.x < -PR) return score(true); if (puck.x > L + PR) return score(false); }
    else { if (puck.x < PR) { puck.x = PR; puck.vx = Math.abs(puck.vx) * 0.92; } if (puck.x > L - PR) { puck.x = L - PR; puck.vx = -Math.abs(puck.vx) * 0.92; } }
    // a puck that rests where nobody plays it slides back to the middle
    stuck = Math.hypot(puck.vx, puck.vy) < 26 && (puck.x < L / 2 || Math.min(puck.y, B - puck.y) < PR + 6 || L - puck.x < PR + 6) ? stuck + dt : 0; if (stuck > 1.6) { stuck = 0; puck.vx = puck.x < L / 2 ? 260 : -260; puck.vy = (B / 2 - puck.y) * 0.8; }
  };
  const loop = (t) => { if (!on || !seen) { last = 0; return; } const dt = Math.min(0.034, last ? (t - last) / 1000 : 0.016); last = t; for (let i = 0; i < 3 && on; i++) step(dt / 3); draw(); box.dataset.p = Math.round(puck.x) + "," + Math.round(puck.y); requestAnimationFrame(loop); };
  const aim = (x, y) => { mine.tx = Math.min(L - MR, Math.max(L / 2 + MR, x)); mine.ty = Math.min(B - MR, Math.max(MR, y)); };
  const at = (e) => { if (!on) return; const r = cv.getBoundingClientRect(), a = (e.clientX - r.left) / k, b = (e.clientY - r.top) / k; tall ? aim(b - (e.pointerType === "touch" ? 50 : 0), a) : aim(a, b); };
  cv.addEventListener("pointermove", at); cv.addEventListener("pointerdown", (e) => { if (on) { cv.setPointerCapture(e.pointerId); at(e); } });
  cv.addEventListener("keydown", (e) => { const d = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key]; if (!d || !on) return; e.preventDefault(); const [a, b] = tall ? [d[1], d[0]] : d; aim(mine.tx + a * 60, mine.ty + b * 60); });
  go.onclick = () => { me = it = 0; $(".s-me", box).textContent = $(".s-it", box).textContent = 0; place(1); on = true; last = 0; box.classList.add("on"); cv.focus({ preventScroll: true }); requestAnimationFrame(loop); };
  new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (seen && !was && on) requestAnimationFrame(loop); }, { threshold: 0.15 }).observe(cv);
  new ResizeObserver(size).observe(cv); size();
})();
