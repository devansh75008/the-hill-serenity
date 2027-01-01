{
const S = window.SITE;
const $ = id => document.getElementById(id);
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = v => Math.min(1, Math.max(0, v));
const ease = v => v * v * (3 - 2 * v);
const tbc = v => v || '<span class="tbc">To confirm</span>';
const ring = (n, fn) => Array.from({ length: n }, (_, i) => fn(i * 360 / n, i)).join("");
const at = (r, deg) => { const a = deg * Math.PI / 180; return [(r * Math.cos(a)).toFixed(1), (r * Math.sin(a)).toFixed(1)]; };

/* ---------- The carved door ---------- */
{
  const hole = "M100 608V250Q100 160 200 150Q300 160 300 250V608Z";
  const big = 6000;
  const rosette = (x, y, r) => `<g transform="translate(${x} ${y})" fill="#c98a4b">${ring(8, d => `<ellipse rx="${r * .2}" ry="${r * .42}" cy="${-r * .55}" transform="rotate(${d})"/>`)}<circle r="${r * .2}" fill="#f0b429"/></g>`;
  let posts = "", dots = "";
  for (let y = 190; y < 600; y += 46) posts += rosette(66, y, 19) + rosette(334, y, 19);
  for (let y = 176; y < 612; y += 12) dots += `<circle cx="42" cy="${y}" r="2.6"/><circle cx="358" cy="${y}" r="2.6"/><circle cx="90" cy="${y}" r="2"/><circle cx="310" cy="${y}" r="2"/>`;
  const arch = [0, 1, 2].map(i => `<path d="M${30 - i * 16} 640V${236 - i * 6}Q${30 - i * 16} ${84 - i * 20} 200 ${52 - i * 22}Q${370 + i * 16} ${84 - i * 20} ${370 + i * 16} ${236 - i * 6}V640" class="line"/>`).join("");
  let petals = "";
  for (let t = 0; t <= 1.001; t += 1 / 22) { // lotus buds along the outer arch
    const u = 1 - t, x = u * u * -12 + 2 * u * t * 200 + t * t * 412, y = u * u * 150 + 2 * u * t * -150 + t * t * 150;
    const dx = 2 * u * 212 + 2 * t * 212, dy = 2 * u * -300 + 2 * t * 300, a = Math.atan2(dy, dx) * 180 / Math.PI;
    petals += `<path class="line" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)})" d="M-9 0Q-11 -14 0 -24Q11 -14 9 0M0 -32v-1"/>`;
  }
  // vasudhara: the falling rice-paste lines along the foot of the wall
  let foot = "";
  for (let x = -1500; x < 1300; x += 20) if (x < -30 || x > 420) foot += `<path class="line" d="M${x} 560v${58}"/><circle cx="${x}" cy="548" r="3.2" fill="#fdf8f0"/>`;
  $("frame").innerHTML = `
    <path fill="#7c2418" fill-rule="evenodd" d="M${-big} ${-big}H${big}V${big}H${-big}Z${hole}"/>
    <rect x="${-big}" y="626" width="${big * 2}" height="${big}" fill="#571509"/>
    <path class="line" d="M-1500 532H-34M434 532H1300M-1500 626H-34M434 626H1300"/>${foot}${arch}${petals}
    <path fill="#3a170d" fill-rule="evenodd" d="M30 640V236Q30 84 200 52Q370 84 370 236V640ZM100 608V250Q100 160 200 150Q300 160 300 250V608Z"/>
    <path fill="#6b3722" d="M52 640V240Q52 104 200 74Q348 104 348 240V640H336V246Q336 118 200 90Q64 118 64 246V640Z" opacity=".55"/>
    <g fill="#c98a4b">${dots}</g>${posts}
    ${[[120, 142, 16], [280, 142, 16], [86, 172, 0], [160, 116, 13], [240, 116, 13]].map(a => rosette(...a)).join("")}
    <g transform="translate(200 112)" fill="none" stroke="#f0b429" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
      <circle r="29" fill="#571509" stroke-width="2"/>
      <path d="M-7 -12L0 -23L7 -12ZM-9 -10C-25 -16 -25 7 -9 4M9 -10C25 -16 25 7 9 4M-9 -11Q-10 3 -5 7Q-4 19 6 18Q12 15 8 10M9 -11Q10 2 4 6Q2 11 4 12M0 -8V-3"/><path d="M-5 -3v0M5 -3v0"/></g>
    <rect x="84" y="606" width="232" height="34" fill="#2a1009"/>`;

  const box = document.querySelector(".threshold"), stage = document.querySelector(".stage"), door = document.querySelector(".door"), head = document.querySelector("header");
  const walk = () => {
    const room = box.offsetHeight - innerHeight, p = room > 10 ? clamp(scrollY / room) : 0;
    const go = clamp(p / .72), set = (k, v) => stage.style.setProperty(k, v.toFixed(4));
    const s = Math.pow(11, ease(go)); set("--s", s); set("--z", Math.min(1, .84 * Math.pow(s, .7)));
    set("--in", ease(go)); set("--out", clamp(p / .22)); set("--hi", clamp((p - .68) / .2));
    door.style.visibility = go >= 1 ? "hidden" : "";
    head.classList.toggle("solid", go > .3 || scrollY > box.offsetHeight - 80);
  };
  let queued = false;
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; walk(); }); } };
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); walk();
}

/* ---------- House facts ---------- */
$("facts").innerHTML = [["Opening", S.house.opening], ["Rooms", S.house.rooms], ["Rates", S.house.rates], ["Arrival", S.house.times], ["Guests", `Up to ${S.maxGuestsPerRoom} in a room`]]
  .map(([a, b]) => `<div><dt>${a}</dt><dd>${tbc(b)}</dd></div>`).join("");
$("hostText").innerHTML = S.hosts || "Who you will meet at the door, and their story of this place. " + tbc();
$("mail").textContent = S.email; $("mail").href = "mailto:" + S.email; $("mapLink").href = S.map;

/* ---------- Line drawings ---------- */
{
  const P = (d, k, t = "") => `<path pathLength="1" style="--k:${k}" d="${d}" ${t}/>`;
  const C = (r, k) => `<circle class="l" pathLength="1" style="--k:${k}" r="${r}"/>`;
  const D = (x, y, r, k) => `<circle class="d" style="--k:${k}" cx="${x}" cy="${y}" r="${r}"/>`;
  const petal = (r1, r2, w) => `M0 ${-r1}C${w} ${-r1 - (r2 - r1) * .35} ${w * .8} ${-r1 - (r2 - r1) * .75} 0 ${-r2}C${-w * .8} ${-r1 - (r2 - r1) * .75} ${-w} ${-r1 - (r2 - r1) * .35} 0 ${-r1}Z`;
  const turn = d => `transform="rotate(${d})"`;
  // the chowki: dot, star, lotus rings, then footprints of Lakshmi at the four sides
  const foot = (d, m) => `<g transform="rotate(${d}) translate(${m * 17} -262) scale(${m} 1)">${P("M0 20C-11 20 -12 6 -7 -2C-4 -9 -9 -18 0 -20C10 -22 13 -8 9 0C6 8 11 20 0 20Z", 11)}${[-7, -1, 5, 10].map((x, i) => D(x, -29 + i * 1.6, 2.6, 12)).join("")}</g>`;
  const chowki = D(0, 0, 7, 0) + C(20, 1) +
    P("M0 -62L54 31H-54Z", 2) + P("M0 62L54 -31H-54Z", 2.5) + C(70, 3) +
    ring(8, d => P(petal(74, 124, 30), 4, turn(d))) + ring(8, d => P(petal(84, 110, 13), 5, turn(d))) +
    ring(16, d => D(...at(134, d + 11.25), 4, 6)) + C(146, 7) + C(154, 7.4) +
    ring(16, d => P(petal(158, 208, 24), 8, turn(d))) + ring(32, d => D(...at(218, d + 5.6), 3, 9)) +
    C(228, 10) + ring(4, d => foot(d, 1) + foot(d, -1)) +
    ring(4, d => `<g ${turn(d + 45)}>${P("M0 -236Q-26 -262 0 -292Q26 -262 0 -236M-10 -238Q-52 -240 -56 -262M10 -238Q52 -240 56 -262", 11)}${D(0, -262, 4, 12)}</g>`);
  // likhai: a carved window panel
  let wood = "";
  for (const s of [1, -1]) for (let i = 0; i < 6; i++) {
    const y = 250 - i * 74;
    wood += P(`M${s * 178} ${y}C${s * 214} ${y - 14} ${s * 214} ${y - 60} ${s * 178} ${y - 74}M${s * 178} ${y - 8}C${s * 156} ${y - 20} ${s * 156} ${y - 46} ${s * 178} ${y - 62}`, 3 + i * .8) + D(s * 190, y - 37, 4, 4 + i * .8);
  }
  const likhai = P("M-136 262V-90C-136 -170 -60 -190 0 -214C60 -190 136 -170 136 -90V262", 0) + P("M-122 262V-86C-122 -156 -54 -176 0 -198C54 -176 122 -156 122 -86V262", 1) +
    P("M-232 262V-180C-232 -240 -100 -256 0 -290C100 -256 232 -240 232 -180V262M-256 262H256M-256 276H256", 2) + P("M0 -190V262", 2) + wood +
    [-61, 61].map(x => [-60, 60, 180].map((y, i) => `<g transform="translate(${x} ${y})">${C(44, 4 + i)}${ring(8, d => P(petal(8, 38, 12), 5 + i, turn(d)))}${D(0, 0, 5, 6 + i)}</g>`).join("")).join("") +
    `<g transform="translate(0 -244)">${C(27, 8)}${P("M-7 -12L0 -23L7 -12ZM-9 -10C-25 -16 -25 7 -9 4M9 -10C25 -16 25 7 9 4M-9 -11Q-10 3 -5 7Q-4 19 6 18Q12 15 8 10M9 -11Q10 2 4 6Q2 11 4 12M0 -8V-3", 9)}</g>`;
  // chholiya: shield, two swords, the ransing horns
  const sword = s => P(`M${s * -190} 226Q${s * 30} 120 ${s * 214} -196Q${s * 76} 50 ${s * -176} 196Z`, 6) + P(`M${s * -160} 176Q${s * -176} 220 ${s * -146} 240M${s * -183} 211L${s * -232} 240`, 7) + D(s * -240, 245, 8, 8);
  const horn = s => P(`M${s * 60} -214C${s * 20} -290 ${s * 180} -310 ${s * 224} -240C${s * 250} -196 ${s * 276} -220 ${s * 286} -256M${s * 72} -210C${s * 50} -264 ${s * 170} -280 ${s * 206} -230C${s * 240} -176 ${s * 290} -200 ${s * 286} -256`, 9);
  const dance = D(0, 0, 14, 0) + C(28, 1) + ring(12, d => P(petal(32, 76, 15), 2, turn(d))) + C(84, 3) + ring(24, d => D(...at(98, d), 4, 4)) + C(112, 4.5) + ring(20, d => P("M0 -116Q-17 -128 0 -144Q17 -128 0 -116", 5, turn(d))) + C(150, 6) + C(160, 6.3) + sword(1) + sword(-1) + horn(1) + horn(-1);
  $("art").innerHTML = [chowki, likhai, dance].map((a, i) => `<g class="a${i ? "" : still ? " on" : ""}">${a}</g>`).join("");
  const arts = [...$("art").children];
  const seeTale = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) arts.forEach((g, i) => g.classList.toggle("on", i == e.target.dataset.art)); }), { rootMargin: "-45% 0px -45%" });
  document.querySelectorAll(".tales article").forEach(a => seeTale.observe(a));
}

/* ---------- The year ---------- */
{
  const house = `<g transform="translate(1120 600)">
    <path fill="#efe7da" d="M0 0H250V112H0Z"/><path fill="#7c2418" d="M0 92H250V112H0Z"/>
    <path fill="#4b4a4c" d="M-22 4L24 -56H226L272 4Z"/><path fill="#5f5e60" d="M-22 4L24 -56H226L220 -48H32L-8 4Z"/>
    ${[22, 84, 190].map(x => `<path fill="#54291a" d="M${x} 24H${x + 38}V66H${x}Z"/><path fill="#f0b429" d="M${x + 6} 30H${x + 17}V60H${x + 6}ZM${x + 21} 30H${x + 32}V60H${x + 21}Z"/>`).join("")}
    <path fill="#3a170d" d="M140 112V40Q157 22 174 40V112Z"/><path fill="#c81e5b" d="M147 112V46Q157 34 167 46V112Z"/></g>`;
  const puff = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" style="fill:var(--tree)"/>`;
  const tree = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path fill="#3a2a20" d="M-9 150Q-2 70 -32 20L-24 14Q0 50 4 66Q12 30 40 0L48 6Q16 50 12 150Z"/>${puff(-44, 4, 40)}${puff(0, -34, 52)}${puff(50, -6, 42)}${puff(8, 16, 36)}</g>`;
  const pines = (x, y, n, c) => Array.from({ length: n }, (_, i) => { const px = x + i * 27 + (i * 37 % 13), h = 64 + (i * 53 % 46), py = y + (i * 29 % 17); return `<path style="fill:${c}" d="M${px} ${py - h}L${px + 9} ${py - h * .6}H${px + 5}L${px + 15} ${py - h * .28}H${px + 8}L${px + 19} ${py}H${px - 19}L${px - 8} ${py - h * .28}H${px - 15}L${px - 5} ${py - h * .6}H${px - 9}Z"/>`; }).join("");
  $("scene").innerHTML = `<rect width="1600" height="900" style="fill:var(--sky)"/>
    <circle cx="1180" cy="220" r="70" style="fill:var(--sun)"/>
    <path style="fill:var(--far)" d="M380 560L700 352L770 392L900 262L980 330L1040 292L1170 190L1262 300L1330 268L1440 352L1600 290V560Z"/>
    <path fill="#7fa0b826" d="M900 262L930 380L980 330ZM1170 190L1190 330L1262 300ZM1440 352L1450 420L1600 290V480H1380Z"/>
    <path style="fill:var(--r1)" d="M0 560Q150 470 330 520T700 470T1060 430T1330 440T1600 400V900H0Z"/>
    <path style="fill:var(--r2)" d="M0 640Q220 540 440 600T860 560T1240 500T1600 520V900H0Z"/>${pines(1290, 535, 12, "var(--r3)")}
    <path style="fill:var(--r3)" d="M0 700Q260 640 520 690T980 640T1600 600V900H0Z"/>
    ${pines(20, 705, 15, "var(--r3)")}${house}
    <path style="fill:var(--field)" d="M0 770Q400 700 800 740T1600 690V900H0Z"/>
    <path style="fill:var(--field2)" d="M0 800Q420 740 820 772T1600 724V748Q1200 764 820 796T0 826Z"/>
    <path style="fill:var(--field2)" d="M0 852Q420 796 820 826T1600 782V812Q1200 826 820 856T0 884Z"/>${tree(960, 610, 1)}${tree(1500, 560, 1.25)}`;

  const year = $("year"), cv = $("weather"), cx = cv.getContext("2d");
  let kind = "winter", bits = [], live = false, W = 0, H = 0;
  const fit = () => { const d = Math.min(devicePixelRatio || 1, 1.5); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0); };
  const seed = () => { const n = Math.round(W / (kind === "monsoon" ? 9 : 20)); bits = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, z: .4 + Math.random() * .6, a: Math.random() * 6.3 })); };
  const look = { winter: ["#ffffff", .9], spring: ["#c81e5b", 1], monsoon: ["#ffffff", 9], autumn: ["#c2571c", 1.3] };
  const tick = () => {
    if (!live) return;
    const [col, v] = look[kind]; cx.clearRect(0, 0, W, H); cx.fillStyle = cx.strokeStyle = col;
    for (const b of bits) {
      b.y += v * b.z * 1.3; b.a += .02; b.x += kind === "monsoon" ? -1.6 * b.z : Math.sin(b.a) * .7;
      if (b.y > H) { b.y = -10; b.x = Math.random() * (W + 60); }
      cx.globalAlpha = kind === "monsoon" ? .45 * b.z : .9 * b.z; cx.beginPath();
      if (kind === "monsoon") { cx.lineWidth = 1.3; cx.moveTo(b.x, b.y); cx.lineTo(b.x - 4, b.y + 20 * b.z); cx.stroke(); }
      else if (kind === "winter") { cx.arc(b.x, b.y, 3.4 * b.z, 0, 7); cx.fill(); }
      else { cx.ellipse(b.x, b.y, 7 * b.z, 3.4 * b.z * Math.abs(Math.cos(b.a)) + .6, b.a, 0, 7); cx.fill(); }
    }
    requestAnimationFrame(tick);
  };
  const pick = id => {
    const f = S.festivals.find(f => f.id === id);
    $("fest").innerHTML = `<h3>${f.name}</h3><p class="when">${f.when}</p><p>${f.text}</p>`;
    year.dataset.season = kind = f.season; seed();
    for (const b of $("months").children) b.setAttribute("aria-pressed", b.dataset.id === id);
  };
  $("months").innerHTML = S.festivals.map(f => `<button type="button" data-id="${f.id}"><b>${f.name}</b><small>${f.when}</small></button>`).join("");
  $("months").addEventListener("click", e => { const b = e.target.closest("button"); if (b) pick(b.dataset.id); });
  fit(); pick("phooldei");
  addEventListener("resize", () => { fit(); seed(); });
  if (!still) new IntersectionObserver(([e]) => { const was = live; live = e.isIntersecting; if (live && !was) tick(); }).observe(year);
}

/* ---------- The thali ---------- */
{
  const fill = d => {
    const dots = (n, r, c, rad) => Array.from({ length: n }, (_, i) => { const q = Math.sqrt((i + .5) / n) * rad, a = i * 2.4; return `<circle cx="${(50 + q * Math.cos(a)).toFixed(1)}" cy="${(50 + q * Math.sin(a)).toFixed(1)}" r="${r}" fill="${c[i % c.length]}"/>`; }).join("");
    if (d.id === "roti") return `<g><ellipse cx="50" cy="55" rx="46" ry="45" fill="#0003"/><circle cx="50" cy="50" r="46" fill="#4f3021"/><circle cx="50" cy="48" r="45" fill="${d.c}"/>${dots(15, 3.4, ["#4a2c1e", "#8a5d45", "#57351f"], 38)}</g>`;
    if (d.id === "bal") return `<g>${[[28, 30], [60, 26], [40, 60], [72, 56]].map(([x, y], i) => `<g transform="rotate(${i * 9 - 12} ${x} ${y})"><rect x="${x - 15}" y="${y - 9}" width="34" height="24" rx="3" fill="#35170b"/><rect x="${x - 15}" y="${y - 12}" width="34" height="22" rx="3" fill="${d.c}"/>${Array.from({ length: 12 }, (_, k) => `<circle cx="${x - 11 + k % 4 * 8.6}" cy="${y - 8 + (k / 4 | 0) * 7}" r="2.9" fill="#fff"/>`).join("")}</g>`).join("")}</g>`;
    const inside = { bhatt: dots(26, 4.2, ["#120a08", "#3c2319", "#1c0f0a"], 31), gutke: dots(13, 7.4, ["#f2c14f", "#d98f1f", "#efb63c"], 28) + '<path d="M34 40q10 -9 22 -2M50 64q12 2 17 -9" stroke="#b3200f" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M44 52l6 -5M62 42l5 4M38 62l5 3" stroke="#2f7d2a" stroke-width="3.4" stroke-linecap="round"/>', kafuli: dots(14, 4, ["#56883a", "#2f5420"], 29) + '<path d="M36 50q8 -12 16 0t16 -2" stroke="#fff6dc" stroke-width="3" fill="none" stroke-linecap="round"/>', kheer: dots(20, 2, ["#fffaf0", "#d8c9a5"], 30) + '<path d="M42 44l7 3M56 55l6 -4M46 60l5 1" stroke="#b5652b" stroke-width="4.4" stroke-linecap="round"/>', chutney: dots(18, 2, ["#b9c27c", "#65713a"], 30) }[d.id];
    return `<circle cx="50" cy="56" r="47" fill="#5c350055"/><circle class="rim" cx="50" cy="50" r="46" fill="#e7bd58" stroke="#8a5a17" stroke-width="2"/><circle cx="50" cy="50" r="40" fill="#8f5f1c"/><circle cx="50" cy="52" r="37" fill="${d.c}"/><g transform="translate(0 2)">${inside}</g>`;
  };
  const t = $("thali");
  t.innerHTML = S.dishes.map((d, i) => `<button type="button" aria-label="${d.name}" data-id="${d.id}" style="left:${d.x}%;top:${d.y}%;width:${d.r}%;--i:${i}"><svg viewBox="0 0 100 100" aria-hidden="true">${fill(d)}${d.id === "bhatt" || d.id === "roti" ? '<path class="steam" d="M42 30q-8 -9 0 -18t0 -18"/><path class="steam" style="animation-delay:1.4s" d="M58 30q-8 -9 0 -18t0 -18"/>' : ""}</svg></button>`).join("");
  const pick = id => {
    const d = S.dishes.find(d => d.id === id);
    $("dish").innerHTML = `<h3>${d.name}</h3><p class="when">${d.kind}</p><p>${d.text}</p>`;
    for (const b of t.children) b.setAttribute("aria-pressed", b.dataset.id === id);
  };
  t.addEventListener("click", e => { const b = e.target.closest("button"); if (b) pick(b.dataset.id); });
  pick("bhatt");
  if (!still) {
    t.classList.add("wait");
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); t.classList.add("served"); t.classList.remove("wait"); setTimeout(() => t.classList.remove("served"), 1400); } }, { threshold: .25 }).observe(t);
  }
}

/* ---------- Nearby ---------- */
{
  const home = [452, 300];
  const ridge = (x, y, s) => `<path d="M${x} ${y}l${26 * s} ${-34 * s}l${15 * s} ${16 * s}l${18 * s} ${-28 * s}l${34 * s} ${46 * s}" fill="none" stroke="#5f8a7c" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;
  const lake = (x, y, a, b, r) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" transform="rotate(${r} ${x} ${y})" fill="#3f9db0"/>`;
  $("map").innerHTML = `${[[20, 120, 1], [90, 90, 1.2], [330, 110, 1.3], [440, 150, 1], [20, 430, 1.1], [150, 490, 1], [540, 210, 1], [540, 400, 1.2], [320, 510, .9], [120, 210, .8]].map(a => ridge(...a)).join("")}
    ${lake(70, 312, 14, 30, -30)}${lake(376, 388, 13, 25, 35)}${lake(262, 414, 17, 10, 10)}${lake(246, 394, 9, 7, 0)}${lake(486, 478, 20, 13, 20)}
    <path id="trail" class="trail" pathLength="1"/>
    <g transform="translate(${home[0]} ${home[1]})"><path fill="#fdf8f0" d="M-17 0H17V-22H-17Z"/><path fill="#c81e5b" d="M-24 -20L-11 -38L0 -25L11 -38L24 -20Z"/><path fill="#12302a" d="M-5 0V-13H5V0Z"/><text x="31" y="-8" style="font-weight:600">The Hill Serenity</text></g>` +
    S.places.map(p => `<g class="pin" role="button" tabindex="0" data-id="${p.id}" aria-label="${p.name}"><circle class="hit" cx="${p.x}" cy="${p.y}" r="30"/><circle class="dot" cx="${p.x}" cy="${p.y}" r="8"/><text x="${p.x}" y="${p.y + (p.id === "ghorakhal" || p.id === "nainital" ? -18 : 32)}" text-anchor="middle">${p.name}</text></g>`).join("");
  const pins = [...$("map").querySelectorAll(".pin")];
  const pick = id => {
    const p = S.places.find(p => p.id === id), [hx, hy] = home, old = $("trail"), t = old.cloneNode();
    t.setAttribute("d", `M${hx} ${hy + 2}Q${(hx + p.x) / 2 + (p.y - hy) * .18} ${(hy + p.y) / 2 - (p.x - hx) * .18} ${p.x} ${p.y}`); old.replaceWith(t);
    $("place").innerHTML = `<img src="assets/site/${p.id}.webp" alt="${p.name}" loading="lazy"><h3>${p.name}</h3><p class="when">${p.kind}, ${p.km ? p.km.toLowerCase() : 'distance <span class="tbc">To confirm</span>'}</p><p>${p.text}</p>`;
    pins.forEach(n => n.setAttribute("aria-pressed", n.dataset.id === id));
  };
  $("map").addEventListener("click", e => { const n = e.target.closest(".pin"); if (n) pick(n.dataset.id); });
  $("map").addEventListener("keydown", e => { const n = e.target.closest(".pin"); if (n && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pick(n.dataset.id); } });
  pick("bhimtal");
}

/* ---------- Enquiry ---------- */
{
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const day = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const say = s => day(s).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
  const many = (n, a, b) => `${n} ${n === 1 ? a : b}`;
  $("arrive").min = iso(new Date());
  const write = () => {
    const a = $("arrive").value, l = $("leave").value, name = $("name").value.trim();
    const ad = Math.max(1, parseInt($("adults").value) || 1), ch = Math.max(0, parseInt($("children").value) || 0);
    const rooms = Math.ceil((ad + ch) / S.maxGuestsPerRoom), want = [...document.querySelectorAll("#form fieldset :checked")].map(c => c.value);
    if (a) { const n = day(a); n.setDate(n.getDate() + 1); $("leave").min = iso(n); }
    const nights = a && l ? Math.round((day(l) - day(a)) / 864e5) : 0;
    const bad = a && a < iso(new Date()) ? "The arrival date has already passed." : a && l && nights < 1 ? "The leaving date needs to be after you arrive." : "";
    const when = nights > 0 && !bad ? `from ${say(a)} to ${say(l)}, ${many(nights, "night", "nights")}` : a && !bad ? `from ${say(a)}` : "soon, and my dates are open";
    const list = want.length > 1 ? want.slice(0, -1).join(", ") + " and " + want.at(-1) : want[0];
    const text = `Namaste${name ? `, this is ${name}` : ""}. I would like to stay at The Hill Serenity ${when}.\n\nWe are ${many(ad, "adult", "adults")}${ch ? ` and ${many(ch, "child", "children")}` : ""}, so ${many(rooms, "room", "rooms")}.${list ? `\n\nWe would love to ${list}.` : ""}`;
    $("letter").textContent = text; $("problem").textContent = bad;
    const send = $("send");
    if (bad) { send.removeAttribute("href"); send.style.opacity = .5; } else { send.href = `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(text)}`; send.style.opacity = ""; }
  };
  $("form").addEventListener("input", write); $("form").addEventListener("submit", e => e.preventDefault()); write();
}

const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("seen"); seen.unobserve(e.target); } }), { threshold: 0, rootMargin: "0px 0px -12%" });
document.querySelectorAll(".rise").forEach(n => seen.observe(n));
}
