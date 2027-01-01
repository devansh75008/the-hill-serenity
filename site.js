{
const S = window.SITE, $ = id => document.getElementById(id);
const many = (n, a, b = a + "s") => `${n} ${n === 1 ? a : b}`;
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const day = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const plus = (s, n) => { const d = day(s); d.setDate(d.getDate() + n); return iso(d); };
const show = (s, o = { weekday: "short", day: "numeric", month: "short" }) => day(s).toLocaleDateString("en-IN", o);
const today = iso(new Date());

/* ---------- One booking, shared by the bar, the dialog and the sticky footer ---------- */
const b = { a: today, l: plus(today, 1), ad: 2, ch: 0 };
const nights = () => b.a && b.l ? Math.round((day(b.l) - day(b.a)) / 864e5) : 0;
const rooms = () => Math.ceil((b.ad + b.ch) / S.maxGuestsPerRoom);
const people = () => many(b.ad, "adult") + (b.ch ? `, ${many(b.ch, "child", "children")}` : "");
const problem = () => !b.a || !b.l ? "Choose your check-in and check-out dates." : b.a < today ? "The check-in date has already passed." : nights() < 1 ? "Check-out needs to be after check-in." : rooms() > S.maxRooms ? "That is a large group. Send the request and we will tell you what is possible." : "";

const draw = () => {
  $("inText").textContent = b.a ? show(b.a) : "Add date"; $("outText").textContent = b.l ? show(b.l) : "Add date";
  $("guestText").textContent = `${people()}, ${many(rooms(), "room")}`;
  $("under").textContent = `${S.fromRate ? S.fromRate + ". " : ""}${nights() > 0 ? many(nights(), "night") + ". " : ""}No payment now. We confirm your room and rate on WhatsApp.`;
  $("stickyDates").textContent = b.a && b.l ? `${show(b.a, { day: "numeric", month: "short" })} to ${show(b.l, { day: "numeric", month: "short" })}` : "Choose dates";
  $("stickyGuests").textContent = `${people()}, ${many(rooms(), "room")}`;
  const bad = problem(), stop = bad && rooms() <= S.maxRooms || !b.a || !b.l || nights() < 1 || b.a < today;
  const long = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
  $("sum").className = stop ? "sum bad" : "sum";
  $("sum").textContent = bad || `${many(nights(), "night")}, ${show(b.a)} to ${show(b.l)}. ${people()} in ${many(rooms(), "room")}.`;
  if (stop) $("send").removeAttribute("href");
  else {
    const name = $("name").value.trim(), note = $("note").value.trim();
    $("send").href = `https://wa.me/${S.whatsapp}?text=` + encodeURIComponent(`Hello, I would like to book a stay at The Hill Serenity.\n\nCheck-in: ${show(b.a, long)}\nCheck-out: ${show(b.l, long)} (${many(nights(), "night")})\nGuests: ${people()}\nRooms: ${rooms()}${name ? `\nName: ${name}` : ""}${note ? `\nNote: ${note}` : ""}\n\nPlease confirm the room and the rate.`);
  }
};

/* ---------- Popovers ---------- */
let picking = "a", view = day(today.slice(0, 8) + "01");
const shut = () => { $("cal").hidden = $("guests").hidden = true; for (const i of ["dateBtn", "dateBtn2", "guestBtn"]) $(i).setAttribute("aria-expanded", "false"); };
const friday = n => { const d = day(today); return plus(today, (5 - d.getDay() + 7) % 7 + n * 7); };
const calendar = () => {
  const month = k => {
    const m = new Date(view.getFullYear(), view.getMonth() + k, 1), count = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
    let cells = ["S", "M", "T", "W", "T", "F", "S"].map(x => `<i>${x}</i>`).join("") + "<i></i>".repeat(m.getDay());
    for (let d = 1; d <= count; d++) {
      const s = iso(new Date(m.getFullYear(), m.getMonth(), d)), c = s === b.a || s === b.l ? "end" : b.l && s > b.a && s < b.l ? "mid" : "";
      cells += `<button type="button" data-d="${s}" class="${c}" aria-label="${show(s, { day: "numeric", month: "long", year: "numeric" })}" ${s < today ? "disabled" : ""}>${d}</button>`;
    }
    return `<div><div class="calhead"><button type="button" data-go="-1" aria-label="Previous month" ${k || iso(view) <= today.slice(0, 8) + "01" ? "disabled" : ""}>‹</button>${m.toLocaleDateString("en-IN", { month: "long", year: "numeric" })}<button type="button" data-go="1" aria-label="Next month" class="${k ? "" : "first"}">›</button></div><div class="days">${cells}</div></div>`;
  };
  $("cal").innerHTML = `<div class="quick"><button type="button" data-q="tonight">Tonight</button><button type="button" data-q="0">This weekend</button><button type="button" data-q="1">Next weekend</button></div><div class="cals">${month(0)}${month(1)}</div>`;
};
const openCal = which => { const was = !$("cal").hidden && picking === which; shut(); if (was) return; picking = which; if (b.a >= today) view = day(b.a.slice(0, 8) + "01"); calendar(); $("cal").hidden = false; $(which === "a" ? "dateBtn" : "dateBtn2").setAttribute("aria-expanded", "true"); };
$("dateBtn").onclick = () => openCal("a"); $("dateBtn2").onclick = () => openCal("l");
$("cal").onclick = e => {
  const t = e.target.closest("button"); if (!t) return;
  if (t.dataset.go) { view = new Date(view.getFullYear(), view.getMonth() + +t.dataset.go, 1); calendar(); return; }
  if (t.dataset.q) { const q = t.dataset.q; b.a = q === "tonight" ? today : friday(+q); b.l = plus(b.a, q === "tonight" ? 1 : 2); draw(); shut(); $("dateBtn").focus(); return; }
  const d = t.dataset.d;
  if (picking === "a" || d <= b.a) { b.a = d; b.l = ""; picking = "l"; draw(); calendar(); $("cal").querySelector(`[data-d="${d}"]`)?.focus(); $("dateBtn").setAttribute("aria-expanded", "false"); $("dateBtn2").setAttribute("aria-expanded", "true"); }
  else { b.l = d; draw(); shut(); $("dateBtn2").focus(); }
};
const guestBox = () => {
  const row = (k, name, min, max) => `<div class="step"><span>${name}</span><button type="button" data-k="${k}" data-n="-1" aria-label="Fewer ${name.toLowerCase()}" ${b[k] <= min ? "disabled" : ""}>−</button><b>${b[k]}</b><button type="button" data-k="${k}" data-n="1" aria-label="More ${name.toLowerCase()}" ${b[k] >= max ? "disabled" : ""}>+</button></div>`;
  $("guests").innerHTML = row("ad", "Adults", 1, 12) + row("ch", "Children", 0, 8) + `<p>${many(rooms(), "room")}, with up to ${S.maxGuestsPerRoom} guests in each.</p><button type="button" class="btn wide" data-done>Done</button>`;
};
$("guestBtn").onclick = () => { const was = !$("guests").hidden; shut(); if (!was) { guestBox(); $("guests").hidden = false; $("guestBtn").setAttribute("aria-expanded", "true"); } };
$("guests").onclick = e => { const t = e.target.closest("button"); if (!t) return; if ("done" in t.dataset) { shut(); $("guestBtn").focus(); return; } const { k, n } = t.dataset; b[k] += +n; draw(); guestBox(); const same = $("guests").querySelector(`[data-k=${k}][data-n="${n}"]`); (same.disabled ? $("guests").querySelector(`[data-k=${k}]:not(:disabled)`) : same).focus(); };
document.addEventListener("click", e => { if (!e.composedPath().includes($("bar"))) shut(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") shut(); });

/* ---------- Dialog ---------- */
const book = note => { shut(); if (!b.l && b.a) b.l = plus(b.a, 1); if (note) $("note").value = note; $("arrive").value = b.a; $("leave").value = b.l; $("arrive").min = today; $("leave").min = plus(b.a, 1); $("adults").value = b.ad; $("children").value = b.ch; draw(); $("dlg").showModal(); };
$("bar").onsubmit = e => { e.preventDefault(); book(); };
$("req").onsubmit = e => e.preventDefault();
document.addEventListener("click", e => { const t = e.target.closest("[data-book]"); if (t) book(t.dataset.book && (t.dataset.book[0].toUpperCase() + t.dataset.book.slice(1))); });
$("close").onclick = () => $("dlg").close();
$("dlg").onclick = e => { if (e.target === $("dlg")) $("dlg").close(); };
$("req").oninput = e => {
  const num = (id, lo, hi) => Math.min(hi, Math.max(lo, parseInt($(id).value) || lo));
  const moved = e.target.id === "arrive" && $("arrive").value;
  b.a = $("arrive").value; b.l = $("leave").value; b.ad = num("adults", 1, 12); b.ch = num("children", 0, 8);
  if (moved) { $("leave").min = plus(b.a, 1); if (b.l <= b.a) { b.l = plus(b.a, 1); $("leave").value = b.l; } }
  draw();
};

/* ---------- Content ---------- */
$("wa").href = `https://wa.me/${S.whatsapp}`;
$("amenities").innerHTML = S.amenities.map(a => `<li>${a}</li>`).join("");
$("rooms").innerHTML = S.rooms.map(r => `<article><img src="${r.photo}" alt="${r.name}" loading="lazy"><div><h3>${r.name}</h3><p>${r.bed}. Sleeps ${r.sleeps}.${r.rate ? ` <b>${r.rate}</b>` : ""}</p><button class="btn" data-book="${r.name}">Request this room</button></div></article>`).join("");
$("faq").innerHTML = S.faqs.filter(f => f[1]).map(([q, a], i) => `<details ${i ? "" : "open"}><summary>${q}</summary><p>${a}</p></details>`).join("");

const places = f => { $("rail").innerHTML = S.places.filter(p => f === "all" || p.type === f).map(p => `<article><div class="pic"><img src="assets/site/${p.id}.webp" alt="${p.name}" loading="lazy"><span>${p.km}</span></div><h3>${p.name}</h3><p>${p.text}</p></article>`).join(""); $("rail").scrollLeft = 0; };
$("filter").onclick = e => { const t = e.target.closest("button"); if (!t) return; for (const x of $("filter").children) x.setAttribute("aria-pressed", x === t); places(t.dataset.f); };
const slide = n => $("rail").scrollBy({ left: n * ($("rail").firstElementChild.offsetWidth + 18) * (innerWidth > 960 ? 2 : 1), behavior: "smooth" });
$("prev").onclick = () => slide(-1); $("next").onclick = () => slide(1); places("all");

let stay = S.plans[1];
const plan = () => {
  $("planTabs").innerHTML = S.plans.map(p => `<button type="button" data-n="${p.nights}" aria-pressed="${p === stay}">${p.title}</button>`).join("");
  $("planDays").innerHTML = stay.days.map(([a, t]) => `<li><b>${a}</b><span>${t}</span></li>`).join("");
  $("planBtn").textContent = `Book ${many(stay.nights, "night")}`;
};
$("planTabs").onclick = e => { const t = e.target.closest("button"); if (!t) return; stay = S.plans.find(p => p.nights === +t.dataset.n); plan(); $("planTabs").querySelector("[aria-pressed=true]").focus(); };
$("planBtn").onclick = () => { b.l = plus(b.a || today, stay.nights); b.a = b.a || today; book(); }; plan();

const word = { best: "Best", good: "Good", quiet: "Quiet", wet: "Rainy" };
const month = i => { $("monthText").textContent = S.months[i][2]; [...$("months").children].forEach((x, k) => x.setAttribute("aria-pressed", k === i)); };
$("months").innerHTML = S.months.map(m => `<button type="button" class="${m[1]}">${m[0]}<small>${word[m[1]]}</small></button>`).join("");
$("months").onclick = e => { const t = e.target.closest("button"); if (t) month([...$("months").children].indexOf(t)); };
month(new Date().getMonth());

new IntersectionObserver(([e]) => document.querySelector(".sticky").classList.toggle("on", !e.isIntersecting && e.boundingClientRect.top < 0)).observe($("bar"));
draw();
}
