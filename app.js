const { useState, useEffect, useRef, useCallback } = React;
const WHATSAPP = "917500875006";
const EMAIL = "namaste@thehillserenity.com";
const MAP = "https://maps.app.goo.gl/3wiknEp5PKnJ9Vbb9";
const SOUND = { file: "assets/site/hill-ambience.mp3", start: 0.25, length: 64, volume: 0.55 };
const PER_ROOM = 3;
const MAX_ROOMS = 4;
const MAX_GUESTS = PER_ROOM * MAX_ROOMS;
const STAYS = [
  "The Hill Serenity, Chafi",
  "Cedar Veranda Suite",
  "Valley Sunrise Suite",
  "Entire Sanctuary Buyout",
  "Kainchi Dham Pilgrimage Stay",
  "Seasonal Package",
  "Wellness Retreat",
  "Private Dining"
];
const HERO_SLIDES = [
  { img: "assets/site/facade.webp", pos: "center 35%", line1: "Where Stone Breathes", line2: "& Cedar Sings.", note: "Artist's impression" },
  { img: "assets/site/house.webp", pos: "60% 38%", line1: "White Walls & Glass,", line2: "Quiet Evenings.", note: "The house at dusk" },
  { img: "assets/site/naukuchiatal.webp", pos: "center 60%", line1: "Mornings on the Lake,", line2: "Minutes Away.", note: "Naukuchiatal" },
  { img: "assets/site/kainchi.webp", pos: "center 70%", line1: "Reach Kainchi Dham", line2: "Before the Crowd.", note: "Kainchi Dham" }
];
const HOMESTAY_PILLARS = [
  {
    tag: "Bespoke Accommodations",
    name: "The Rooms & Suites",
    location: "Curved Balconies · Sliding Glass · Valley Air",
    specs: "Full-height sliding glass · Curved top-floor balconies · Up to three guests in a room",
    img: "assets/site/balcony.webp",
    desc: "Slide the glass open and step out. The top-floor rooms have curved balconies under a timber-lined roof, facing the pine slopes of the valley.",
    actionText: "Explore Suites & Balconies →",
    stay: "Cedar Veranda Suite"
  },
  {
    tag: "Chafi Valley · 5,400 ft",
    name: "The Nature & Wilderness",
    location: "Chafi Valley · Pine Slopes · Kalsa River",
    specs: "Kalsa river in the village · Pine forest on both sides · Lakes within a short drive",
    img: "assets/site/valley.webp",
    desc: "Chafi is a small village beside the Kalsa river, with pine-covered hills on both sides. Walk down to the water in the morning and watch the ridges turn gold in the evening.",
    actionText: "Discover River & Trails →",
    note: "I would like to walk the river and forest trails."
  },
  {
    tag: "Hill Hospitality",
    name: "The Homestay Experience",
    location: "Chafi, Nainital · Near Bhimtal",
    specs: "Talk to the house directly · Help with day trips · A quiet base near the lakes",
    img: "assets/site/entrance.webp",
    desc: "You deal with the house itself from your first message. Tell us when you arrive and what you want to see, and we will help you plan your days around it.",
    actionText: "Experience The Homestay →",
    note: "Please help me plan my days."
  }
];
const NEARBY_ATTRACTIONS = [
  {
    name: "Kainchi Dham (Neem Karoli Baba Ashram)",
    category: "Sacred Spiritual Pilgrimage",
    distance: "26 km",
    img: "assets/site/kainchi.webp",
    highlight: "Open From 6 am",
    row: "Ashram in a river valley, via Bhimtal and Bhowali",
    desc: "The ashram of Neem Karoli Baba, beside the river in a narrow valley. Go at opening time for a quiet visit, and avoid long weekends."
  },
  {
    name: "Bhimtal Lake",
    category: "Lake & Boating",
    distance: "6.5 km",
    img: "assets/site/bhimtal.webp",
    highlight: "Boating & Island",
    row: "Nearest lake, with boats and an island",
    desc: "The nearest lake to the house, with an island in the middle. Hire a boat in the morning, or walk along the old dam before sunset."
  },
  {
    name: "Sattal (Seven Lakes)",
    category: "Nature & Birding",
    distance: "13 km",
    img: "assets/site/sattal.webp",
    highlight: "Forest Trails",
    row: "Oak and pine forest, good birdwatching",
    desc: "A cluster of small lakes joined by oak and pine forest. One of the best places near Nainital for birdwatching, so come early."
  },
  {
    name: "Ghorakhal Golu Devta Mandir",
    category: "Sacred Bell Temple",
    distance: "Near Bhowali",
    img: "assets/site/ghorakhal.webp",
    highlight: "Temple of Bells",
    row: "Temple hung with brass bells",
    desc: "The temple of Golu Devta, the god of justice, hung with brass bells left by visitors. Easy to combine with Kainchi Dham."
  },
  {
    name: "Nainital (Naini Lake & Mall Road)",
    category: "Lake Town",
    distance: "21 km",
    img: "assets/site/nainital.webp",
    highlight: "Ropeway & Lake Stroll",
    row: "Naini lake, Naina Devi temple and ropeway",
    desc: "The famous lake town. Visit Naina Devi temple, ride the ropeway, and stroll the Mall Road in the evening."
  },
  {
    name: "Naukuchiatal (Nine-Cornered Lake)",
    category: "Lake & Adventure",
    distance: "11 km",
    img: "assets/site/naukuchiatal.webp",
    highlight: "Paragliding",
    row: "Nine-cornered lake, boating and paragliding",
    desc: "A deep, quiet lake with nine corners and wooded hills all round. Row a boat, or go paragliding over the valley."
  },
  {
    name: "Mukteshwar Ridge & Chauli Ki Jali",
    category: "Himalayan Views",
    distance: "Day trip",
    img: "assets/site/mukteshwar.webp",
    highlight: "Snow Peak Views",
    row: "Ridge temple, cliffs and snow peaks",
    desc: "An old Shiva temple on a high ridge, with the cliffs of Chauli Ki Jali close by. On a clear day the snow peaks fill the horizon."
  },
  {
    name: "Chafi & the Kalsa River",
    category: "In the Village",
    distance: "In Chafi",
    img: "assets/site/valley.webp",
    highlight: "River Walk",
    row: "Riverside walks in the village",
    desc: "The Kalsa river runs through the village. Walk down to the bank, cross the bridge, and follow the paths through the fields."
  }
];
const HOUSE_PHOTOS = [
  { img: "assets/site/house.webp", tag: "The house", name: "The House at Dusk", desc: "Three storeys of white walls and wide glass, with a red gabled roof." },
  { img: "assets/site/balcony.webp", tag: "Top floor", name: "Curved Balconies", desc: "Patterned metal railings under a timber-lined roof." },
  { img: "assets/site/terrace.webp", tag: "First floor", name: "The Long Terrace", desc: "A shared terrace running the width of the house, facing the hills." },
  { img: "assets/site/entrance.webp", tag: "Ground floor", name: "The Entrance", desc: "Stone steps and glass doors lead into the ground floor." },
  { img: "assets/site/valley.webp", tag: "The view", name: "Pine Hills at Sunset", desc: "The Chafi valley from beside the house." }
];
const pressable = (fn) => ({ role: "button", tabIndex: 0, onClick: fn, onKeyDown: (e) => {
  if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    fn();
  }
} });
const toISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fromISO = (s) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
const addDays = (s, n) => {
  const d = fromISO(s);
  d.setDate(d.getDate() + n);
  return toISO(d);
};
const getTodayISO = () => toISO(/* @__PURE__ */ new Date());
const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + "s"}`;
const formatDateDisplay = (s) => s ? fromISO(s).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "Select Date";
const calculateNights = (a, b) => a && b ? Math.round((fromISO(b) - fromISO(a)) / 864e5) : 0;
const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
let lenis = null;
const goTo = (hash) => {
  const el = hash === "#" ? document.body : document.querySelector(hash);
  if (!el) return;
  if (lenis) lenis.scrollTo(hash === "#" ? 0 : el, { offset: hash === "#" ? 0 : -72, duration: 1.3 });
  else window.scrollTo({ top: hash === "#" ? 0 : el.getBoundingClientRect().top + window.scrollY - 72 });
};
const swipe = (fn) => {
  let x = 0, y = 0;
  return {
    onTouchStart: (e) => {
      x = e.touches[0].clientX;
      y = e.touches[0].clientY;
    },
    onTouchEnd: (e) => {
      const dx = e.changedTouches[0].clientX - x, dy = e.changedTouches[0].clientY - y;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) fn(dx < 0 ? 1 : -1);
    }
  };
};
function Hero({ onReserve, children }) {
  const [s, setS] = useState({ now: 0, was: -1, dir: 1 });
  const [paused, setPaused] = useState(calm());
  const go = useCallback((n, dir) => setS((p) => {
    const now = (n + HERO_SLIDES.length) % HERO_SLIDES.length;
    return now === p.now ? p : { now, was: p.now, dir: dir || (now > p.now ? 1 : -1) };
  }), []);
  const step = (d) => setS((p) => ({ now: (p.now + d + HERO_SLIDES.length) % HERO_SLIDES.length, was: p.now, dir: d }));
  const slide = HERO_SLIDES[s.now];
  return /* @__PURE__ */ React.createElement("section", { className: `hero${paused ? " is-paused" : ""}`, "aria-roledescription": "carousel", "aria-label": "The Hill Serenity", ...swipe(step) }, /* @__PURE__ */ React.createElement("div", { className: "hero-slides" }, HERO_SLIDES.map((h, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: `hero-slide${i === s.now ? " now" : ""}${i === s.was ? " was" : ""}${s.was >= 0 ? s.dir > 0 ? " fwd" : " back" : ""}`, "aria-hidden": i !== s.now }, /* @__PURE__ */ React.createElement("img", { src: h.img, alt: h.note, style: { objectPosition: h.pos } })))), /* @__PURE__ */ React.createElement("div", { className: "hero-gradient" }), /* @__PURE__ */ React.createElement("div", { className: "hero-content" }, /* @__PURE__ */ React.createElement("div", { className: "hero-eyebrow hero-anim" }, "Boutique Alpine Sanctuary · Chafi, Nainital"), /* @__PURE__ */ React.createElement("h1", { className: "hero-title hero-anim", key: s.now }, /* @__PURE__ */ React.createElement("span", { className: "mask" }, /* @__PURE__ */ React.createElement("span", null, slide.line1)), /* @__PURE__ */ React.createElement("strong", { className: "mask" }, /* @__PURE__ */ React.createElement("span", null, slide.line2))), /* @__PURE__ */ React.createElement("div", { className: "hero-cta-row hero-anim" }, /* @__PURE__ */ React.createElement("button", { className: "btn-primary", onClick: () => onReserve() }, "Reserve a Stay"), /* @__PURE__ */ React.createElement("a", { href: "#homestay", className: "btn-ghost" }, "Explore Homestay")), /* @__PURE__ */ React.createElement("div", { className: "hero-stats hero-anim" }, /* @__PURE__ */ React.createElement("div", { className: "hero-stat-item" }, "Elevation ", /* @__PURE__ */ React.createElement("span", null, "5,400 ft")), /* @__PURE__ */ React.createElement("div", { className: "hero-stat-item" }, "Bhimtal Lake ", /* @__PURE__ */ React.createElement("span", null, "6.5 km")), /* @__PURE__ */ React.createElement("div", { className: "hero-stat-item" }, "Architecture ", /* @__PURE__ */ React.createElement("span", null, "White Walls · Crimson Roof")), /* @__PURE__ */ React.createElement("div", { className: "hero-stat-item" }, "Rooms ", /* @__PURE__ */ React.createElement("span", null, "Up to 3 Guests Each")))), children, /* @__PURE__ */ React.createElement("div", { className: "hero-controls" }, /* @__PURE__ */ React.createElement("span", { className: "hero-note", key: "n" + s.now }, slide.note), /* @__PURE__ */ React.createElement("div", { className: "hero-buttons" }, /* @__PURE__ */ React.createElement("button", { className: "round-btn", "aria-label": "Previous slide", onClick: () => step(-1) }, "‹"), /* @__PURE__ */ React.createElement("button", { className: "round-btn", "aria-label": paused ? "Play slides" : "Pause slides", onClick: () => setPaused(!paused) }, paused ? "▶" : "❚❚"), /* @__PURE__ */ React.createElement("button", { className: "round-btn", "aria-label": "Next slide", onClick: () => step(1) }, "›")), /* @__PURE__ */ React.createElement("div", { className: "hero-dots" }, HERO_SLIDES.map((h, i) => /* @__PURE__ */ React.createElement("button", { key: i, className: i === s.now ? "on" : "", "aria-label": `Show slide ${i + 1}: ${h.note}`, "aria-current": i === s.now, onClick: () => go(i) }, /* @__PURE__ */ React.createElement("i", { key: i === s.now ? "on" + s.now + paused : "off", onAnimationEnd: () => i === s.now && !paused && step(1) }))))));
}
function Modal({ onClose, label, width, children }) {
  const box = useRef(null);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    const before = document.activeElement;
    if (lenis) lenis.stop();
    document.documentElement.style.overflow = "hidden";
    box.current.focus();
    const key = (e) => {
      if (e.key === "Escape") close.current();
      if (e.key === "Tab") {
        const all = [...box.current.querySelectorAll("button:not(:disabled),a[href],input,select,textarea")];
        const first = all[0], last = all[all.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === box.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("keydown", key);
      document.documentElement.style.overflow = "";
      if (lenis) lenis.start();
      if (before && before.focus) before.focus({ preventScroll: true });
    };
  }, []);
  return /* @__PURE__ */ React.createElement("div", { className: "modal-backdrop", onMouseDown: (e) => {
    if (e.target === e.currentTarget) onClose();
  } }, /* @__PURE__ */ React.createElement("div", { className: "modal-box", role: "dialog", "aria-modal": "true", "aria-label": label, tabIndex: "-1", ref: box, style: width ? { maxWidth: width } : void 0, "data-lenis-prevent": true }, /* @__PURE__ */ React.createElement("button", { className: "modal-close", "aria-label": "Close", onClick: onClose }, "✕"), children));
}
function Viewer({ items, start, action, onAction, onClose }) {
  const [s, setS] = useState({ i: start, was: -1, dir: 1 });
  const step = (d) => setS((p) => ({ i: (p.i + d + items.length) % items.length, was: p.i, dir: d }));
  useEffect(() => {
    const key = (e) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, []);
  const it = items[s.i], old = items[s.was];
  return /* @__PURE__ */ React.createElement(Modal, { onClose, label: it.name, width: "860px" }, /* @__PURE__ */ React.createElement("div", { className: "viewer-stage", ...swipe(step) }, old && /* @__PURE__ */ React.createElement("img", { key: "o" + s.was + s.i, className: `viewer-old ${s.dir > 0 ? "fwd" : "back"}`, src: old.img, alt: "" }), /* @__PURE__ */ React.createElement("img", { key: s.i, className: `viewer-new ${old ? s.dir > 0 ? "fwd" : "back" : ""}`, src: it.img, alt: it.name }), /* @__PURE__ */ React.createElement("button", { className: "round-btn viewer-prev", "aria-label": "Previous", onClick: () => step(-1) }, "‹"), /* @__PURE__ */ React.createElement("button", { className: "round-btn viewer-next", "aria-label": "Next", onClick: () => step(1) }, "›"), /* @__PURE__ */ React.createElement("span", { className: "viewer-count" }, s.i + 1, " / ", items.length)), /* @__PURE__ */ React.createElement("div", { className: "viewer-text", key: "t" + s.i, "aria-live": "polite" }, /* @__PURE__ */ React.createElement("div", { className: "viewer-tag" }, it.tag || it.category, it.distance ? ` · ${it.distance}` : ""), /* @__PURE__ */ React.createElement("h3", null, it.name), /* @__PURE__ */ React.createElement("span", { className: "gold-rule" }), /* @__PURE__ */ React.createElement("p", { className: "section-body" }, it.desc), it.specs && /* @__PURE__ */ React.createElement("p", { className: "section-body viewer-specs" }, it.specs)), /* @__PURE__ */ React.createElement("div", { className: "viewer-actions" }, /* @__PURE__ */ React.createElement("button", { className: "btn-primary", onClick: () => onAction(it) }, action), /* @__PURE__ */ React.createElement("button", { className: "btn-join", onClick: onClose }, "Close")));
}
function App() {
  const [reserveOpen, setReserve] = useState(false);
  const [sentLink, setSentLink] = useState("");
  const [formError, setFormError] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [section, setSection] = useState("");
  const [memberOpen, setMemberOpen] = useState(false);
  const [viewer, setViewer] = useState(null);
  const [audio, setAudio] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRefs = useRef({});
  const [bookingCheckin, setBookingCheckin] = useState(getTodayISO());
  const [bookingCheckout, setBookingCheckout] = useState(addDays(getTodayISO(), 1));
  const [bookingRooms, setBookingRooms] = useState(1);
  const [bookingAdults, setBookingAdults] = useState(2);
  const [bookingChildren, setBookingChildren] = useState(0);
  const [guestPickerOpen, setGuestPickerOpen] = useState(false);
  const [datePickerOpen, setDatePickerOpen] = useState(false);
  const [datePickerStep, setDatePickerStep] = useState("checkin");
  const [pickerYear, setPickerYear] = useState(() => (/* @__PURE__ */ new Date()).getFullYear());
  const [pickerMonth, setPickerMonth] = useState(() => (/* @__PURE__ */ new Date()).getMonth());
  const [stay, setStay] = useState(STAYS[0]);
  const [notes, setNotes] = useState("");
  const [capacityNotice, setCapacityNotice] = useState("");
  const guests = bookingAdults + bookingChildren;
  const nights = calculateNights(bookingCheckin, bookingCheckout);
  const openReserve = (pick = {}) => {
    setViewer(null);
    setMenuOpen(false);
    setDatePickerOpen(false);
    setGuestPickerOpen(false);
    if (pick.stay) setStay(pick.stay);
    if (pick.note) setNotes(pick.note);
    setSentLink("");
    setFormError("");
    setReserve(true);
  };
  const changeRooms = (n) => {
    if (n < 1 || n > MAX_ROOMS) return;
    if (guests > n * PER_ROOM) {
      setCapacityNotice(`${plural(guests, "guest")} need ${plural(Math.ceil(guests / PER_ROOM), "room")}. Each room takes up to ${PER_ROOM}.`);
      return;
    }
    setCapacityNotice("");
    setBookingRooms(n);
  };
  const changeGuests = (adults, children) => {
    if (adults < 1 || children < 0 || adults + children > MAX_GUESTS) return;
    const need = Math.ceil((adults + children) / PER_ROOM);
    setBookingAdults(adults);
    setBookingChildren(children);
    if (need > bookingRooms) {
      setBookingRooms(need);
      setCapacityNotice(`We added a room. Each room takes up to ${PER_ROOM} guests.`);
    } else setCapacityNotice("");
  };
  const changeCheckin = (d) => {
    if (!d) return;
    setBookingCheckin(d);
    if (bookingCheckout <= d) setBookingCheckout(addDays(d, 1));
  };
  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 10);
      let on = "";
      for (const id of ["homestay", "nearby", "our-story", "contact"]) if (document.getElementById(id).getBoundingClientRect().top < window.innerHeight * 0.4) on = id;
      setSection(on);
    };
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => {
    const away = (e) => {
      if (!e.target.closest(".booking-field")) {
        setDatePickerOpen(false);
        setGuestPickerOpen(false);
      }
    };
    const key = (e) => {
      if (e.key === "Escape") {
        setDatePickerOpen(false);
        setGuestPickerOpen(false);
        setMenuOpen(false);
      }
    };
    const link = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (a) {
        e.preventDefault();
        setMenuOpen(false);
        goTo(a.getAttribute("href"));
      }
    };
    document.addEventListener("click", away);
    document.addEventListener("click", link);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("click", away);
      document.removeEventListener("click", link);
      document.removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    if (calm()) return;
    gsap.registerPlugin(ScrollTrigger);
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t) => lenis.raf(t * 1e3);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const ctx = gsap.context(() => {
      gsap.to(".scroll-bar", { width: "100%", ease: "none", scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 0.3 } });
      gsap.from(".hero-eyebrow, .hero-cta-row, .hero-stats, .hero-controls", { y: 40, opacity: 0, duration: 1.2, ease: "power3.out", stagger: 0.15, delay: 0.35 });
      gsap.to(".hero-slides", { yPercent: 18, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
      gsap.to(".hero-content", { yPercent: -8, opacity: 0.1, ease: "none", scrollTrigger: { trigger: ".hero", start: "35% top", end: "bottom top", scrub: true } });
      gsap.fromTo(".vision-img", { scale: 1.02 }, { scale: 1.18, ease: "none", scrollTrigger: { trigger: "#our-story", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".nearby-bg", { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: "#nearby", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.utils.toArray(".heading").forEach((h) => {
        const t = gsap.timeline({ scrollTrigger: { trigger: h, start: "top 84%", once: true } });
        t.from(h.querySelectorAll(".section-eyebrow"), { opacity: 0, y: 18, duration: 0.7, ease: "power2.out" }).from(h.querySelectorAll(".section-title"), { clipPath: "inset(0 0 100% 0)", y: 44, duration: 1.1, ease: "power4.out" }, "-=0.45").from(h.querySelectorAll(".gold-rule"), { scaleX: 0, transformOrigin: h.dataset.center ? "50% 50%" : "0 50%", duration: 0.9, ease: "power3.inOut" }, "-=0.75").from(h.querySelectorAll(".section-body, .heading-btn"), { opacity: 0, y: 22, duration: 0.8, stagger: 0.1, ease: "power2.out" }, "-=0.55");
      });
      const cards = gsap.utils.toArray(".reveal");
      gsap.set(cards, { opacity: 0, y: 70 });
      ScrollTrigger.batch(cards, { start: "top 90%", once: true, onEnter: (set) => {
        gsap.to(set, { opacity: 1, y: 0, duration: 1.1, stagger: 0.13, ease: "power3.out", clearProps: "transform" });
        set.forEach((c, i) => gsap.fromTo(c.querySelector("img"), { clipPath: "inset(100% 0 0 0)", scale: 1.3 }, { clipPath: "inset(0% 0 0 0)", scale: 1, duration: 1.35, delay: i * 0.13, ease: "power4.inOut", clearProps: "all" }));
      } });
      gsap.from(".distance-row", { opacity: 0, x: -24, duration: 0.6, stagger: 0.07, ease: "power2.out", scrollTrigger: { trigger: ".distance-table", start: "top 85%", once: true } });
      gsap.from(".story-photo", { clipPath: "inset(0 0 0 100%)", duration: 1.4, ease: "power4.inOut", scrollTrigger: { trigger: ".story-photo", start: "top 80%", once: true } });
    });
    const again = () => ScrollTrigger.refresh();
    window.addEventListener("load", again);
    return () => {
      window.removeEventListener("load", again);
      gsap.ticker.remove(tick);
      ctx.revert();
      lenis.destroy();
      lenis = null;
    };
  }, []);
  const toggleAudio = async () => {
    const a = audioRefs.current, on = !a.on;
    a.on = on;
    setAudio(on);
    setAudioError(false);
    clearTimeout(a.timer);
    try {
      if (!a.ctx) {
        a.ctx = new (window.AudioContext || window.webkitAudioContext)();
        a.gain = a.ctx.createGain();
        a.gain.gain.value = 0;
        a.gain.connect(a.ctx.destination);
      }
      if (!on) {
        a.gain.gain.setTargetAtTime(0, a.ctx.currentTime, 0.3);
        a.timer = setTimeout(() => a.ctx.suspend(), 1800);
        return;
      }
      a.ctx.resume();
      if (!a.loading) a.loading = fetch(SOUND.file).then((r) => {
        if (!r.ok) throw new Error(`Sound file: ${r.status}`);
        return r.arrayBuffer();
      }).then((data) => new Promise((ok, fail) => a.ctx.decodeAudioData(data, ok, fail))).then((buffer) => {
        const src = a.ctx.createBufferSource();
        src.buffer = buffer;
        src.loop = true;
        src.loopStart = SOUND.start;
        src.loopEnd = SOUND.start + SOUND.length;
        src.connect(a.gain);
        src.start(0, SOUND.start);
      });
      await a.loading;
      if (a.on) a.gain.gain.setTargetAtTime(SOUND.volume, a.ctx.currentTime, 0.9);
    } catch (e) {
      console.warn(e);
      a.loading = null;
      a.on = false;
      setAudio(false);
      setAudioError(true);
    }
  };
  useEffect(() => {
    const onHide = () => {
      const a = audioRefs.current;
      if (a.on && a.ctx) document.hidden ? a.ctx.suspend() : a.ctx.resume();
    };
    document.addEventListener("visibilitychange", onHide);
    return () => document.removeEventListener("visibilitychange", onHide);
  }, []);
  const soundButton = (place, hidden) => /* @__PURE__ */ React.createElement("button", { className: `sound-btn ${place}${audio ? " on" : ""}${hidden ? " away" : ""}`, onClick: toggleAudio, "aria-pressed": audio, "aria-label": "Mountain sound" }, /* @__PURE__ */ React.createElement("span", { className: "sound-bars", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null)), /* @__PURE__ */ React.createElement("span", { className: "sound-text" }, audioError ? "Sound could not load" : audio ? "Sound on" : "Play mountain sound"));
  const handleReserve = (e) => {
    e.preventDefault();
    const f = e.target, name = f.name.value.trim(), phone = f.phone.value.trim(), email = f.email.value.trim();
    const error = phone.replace(/\D/g, "").length < 10 ? "Please enter a phone number with at least 10 digits." : bookingCheckin < getTodayISO() ? "The check-in date has already passed." : nights < 1 ? "Check-out needs to be after check-in." : "";
    setFormError(error);
    if (error) return;
    const link = waLink(`*Reservation Request: The Hill Serenity*

Name: ${name}
Phone: ${phone}${email ? `
Email: ${email}` : ""}
Check-in: ${formatDateDisplay(bookingCheckin)}
Check-out: ${formatDateDisplay(bookingCheckout)} (${plural(nights, "night")})
Guests: ${plural(bookingAdults, "adult")}${bookingChildren ? `, ${plural(bookingChildren, "child", "children")}` : ""}
Rooms: ${bookingRooms}
Stay: ${stay}${notes.trim() ? `
Notes: ${notes.trim()}` : ""}

Please confirm availability and the rate.`);
    setSentLink(link);
    window.open(link, "_blank", "noopener");
  };
  const handleJoin = (e) => {
    e.preventDefault();
    window.open(waLink(`Hello, this is ${e.target.name.value.trim()}. Please add me to The Hill Serenity guest list, so I hear about new rooms and offers.`), "_blank", "noopener");
    setMemberOpen(false);
  };
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "scroll-bar" }), /* @__PURE__ */ React.createElement("div", { className: "ambient-bg" }, /* @__PURE__ */ React.createElement("img", { src: "assets/site/facade.webp", alt: "" })), soundButton("float", !scrolled), /* @__PURE__ */ React.createElement("div", { className: "announcement-bar" }, "Book direct with the house. Tell us your dates and we confirm on WhatsApp.", " ", /* @__PURE__ */ React.createElement("button", { onClick: () => openReserve() }, "Reserve Now →")), /* @__PURE__ */ React.createElement("div", { className: "utility-bar" }, /* @__PURE__ */ React.createElement("div", { className: "utility-links" }, /* @__PURE__ */ React.createElement("a", { href: MAP, target: "_blank", rel: "noopener noreferrer" }, "📍 Chafi, South Gola Range, Nainital · 29.3735°N 79.5804°E"), /* @__PURE__ */ React.createElement("a", { className: "utility-mail", href: "mailto:" + EMAIL }, "✉ ", EMAIL)), /* @__PURE__ */ React.createElement("div", { className: "utility-links" }, /* @__PURE__ */ React.createElement("a", { href: "https://maps.app.goo.gl/3wiknEp5PKnJ9Vbb9", target: "_blank", rel: "noopener noreferrer" }, "Directions"), /* @__PURE__ */ React.createElement("span", null, "|"), /* @__PURE__ */ React.createElement("a", { href: "#contact" }, "Contact"), /* @__PURE__ */ React.createElement("span", null, "|"), /* @__PURE__ */ React.createElement("button", { onClick: toggleAudio, style: { background: "none", border: "none", color: "rgba(255,255,255,0.65)", cursor: "pointer", fontSize: "12px", fontFamily: "inherit" } }, audio ? "🔊 Sound On" : "🔇 Sound Off"))), /* @__PURE__ */ React.createElement("nav", { className: `ths-nav${scrolled ? " scrolled" : ""}` }, /* @__PURE__ */ React.createElement("div", { className: "nav-inner" }, /* @__PURE__ */ React.createElement("button", { className: "nav-burger", "aria-label": menuOpen ? "Close menu" : "Open menu", "aria-expanded": menuOpen, onClick: () => setMenuOpen(!menuOpen) }, /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null), /* @__PURE__ */ React.createElement("i", null)), /* @__PURE__ */ React.createElement("div", { className: "nav-left" }, /* @__PURE__ */ React.createElement("a", { href: "#homestay", className: "nav-link" + (section === "homestay" ? " on" : "") }, "The Homestay"), /* @__PURE__ */ React.createElement("a", { href: "#nearby", className: "nav-link" + (section === "nearby" ? " on" : "") }, "Nearby Places"), /* @__PURE__ */ React.createElement("a", { href: "#our-story", className: "nav-link" + (section === "our-story" ? " on" : "") }, "Our Story")), /* @__PURE__ */ React.createElement("a", { href: "#", className: "nav-logo" }, /* @__PURE__ */ React.createElement("div", { className: "nav-logo-name" }, "The Hill Serenity"), /* @__PURE__ */ React.createElement("div", { className: "nav-logo-sub" }, "Homestay & Sanctuary · Chafi")), /* @__PURE__ */ React.createElement("div", { className: "nav-right" }, /* @__PURE__ */ React.createElement("a", { href: "#contact", className: "nav-link" + (section === "contact" ? " on" : "") }, "Contact"), /* @__PURE__ */ React.createElement("button", { className: "btn-join", onClick: () => setMemberOpen(true) }, "Join Us"), /* @__PURE__ */ React.createElement("button", { className: "btn-reserve", onClick: () => openReserve() }, "Reserve a Stay"))), /* @__PURE__ */ React.createElement("div", { className: `nav-menu${menuOpen ? " open" : ""}` }, /* @__PURE__ */ React.createElement("a", { href: "#homestay" }, "The Homestay"), /* @__PURE__ */ React.createElement("a", { href: "#nearby" }, "Nearby Places"), /* @__PURE__ */ React.createElement("a", { href: "#our-story" }, "Our Story"), /* @__PURE__ */ React.createElement("a", { href: "#contact" }, "Contact"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
    setMenuOpen(false);
    setMemberOpen(true);
  } }, "Join Us"))), /* @__PURE__ */ React.createElement(Hero, { onReserve: openReserve }, soundButton("in-hero", scrolled)), /* @__PURE__ */ React.createElement("div", { className: "booking-strip" }, /* @__PURE__ */ React.createElement("div", { className: "booking-strip-inner" }, /* @__PURE__ */ React.createElement("div", { className: "booking-field" }, /* @__PURE__ */ React.createElement("label", { className: "booking-label", htmlFor: "booking-dest" }, "Your Stay"), /* @__PURE__ */ React.createElement(
    "select",
    {
      id: "booking-dest",
      className: "booking-select-input",
      value: stay,
      onChange: (e) => setStay(e.target.value)
    },
    STAYS.map((x) => /* @__PURE__ */ React.createElement("option", { key: x, value: x }, x))
  )), /* @__PURE__ */ React.createElement(
    "div",
    {
      className: "booking-field",
      style: { cursor: "pointer", position: "relative" },
      ...pressable(() => {
        setDatePickerStep("checkin");
        const base = fromISO(bookingCheckin);
        setPickerYear(base.getFullYear());
        setPickerMonth(base.getMonth());
        setDatePickerOpen(!datePickerOpen || datePickerStep !== "checkin");
        setGuestPickerOpen(false);
      }),
      "aria-expanded": datePickerOpen && datePickerStep === "checkin"
    },
    /* @__PURE__ */ React.createElement("span", { className: "booking-label" }, "Check-in"),
    /* @__PURE__ */ React.createElement("div", { className: "booking-value", style: { display: "flex", alignItems: "center", justifyContent: "space-between", userSelect: "none" } }, /* @__PURE__ */ React.createElement("span", null, formatDateDisplay(bookingCheckin)), /* @__PURE__ */ React.createElement("span", { style: { fontSize: "12px", color: "var(--gold2)", opacity: 0.9 } }, "📅"))
  ), /* @__PURE__ */ React.createElement(
    "div",
    {
      className: "booking-field",
      style: { cursor: "pointer", position: "relative" },
      ...pressable(() => {
        setDatePickerStep("checkout");
        const base = fromISO(bookingCheckin);
        setPickerYear(base.getFullYear());
        setPickerMonth(base.getMonth());
        setDatePickerOpen(!datePickerOpen || datePickerStep !== "checkout");
        setGuestPickerOpen(false);
      }),
      "aria-expanded": datePickerOpen && datePickerStep === "checkout"
    },
    /* @__PURE__ */ React.createElement("span", { className: "booking-label" }, "Check-out"),
    /* @__PURE__ */ React.createElement("div", { className: "booking-value", style: { display: "flex", alignItems: "center", justifyContent: "space-between", userSelect: "none" } }, /* @__PURE__ */ React.createElement("span", null, formatDateDisplay(bookingCheckout)), /* @__PURE__ */ React.createElement("span", { style: { fontSize: "10px", background: "rgba(181,146,44,0.2)", color: "var(--gold2)", padding: "2px 6px", borderRadius: "2px", fontWeight: 600 } }, calculateNights(bookingCheckin, bookingCheckout), "N")),
    datePickerOpen && /* @__PURE__ */ React.createElement("div", { className: "date-picker-popover", onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { className: "dp-step-bar" }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: `dp-step-pill ${datePickerStep === "checkin" ? "active" : ""}`,
        onClick: () => setDatePickerStep("checkin")
      },
      /* @__PURE__ */ React.createElement("span", { className: "dp-step-label" }, "1. Check-in"),
      /* @__PURE__ */ React.createElement("span", { className: "dp-step-val" }, formatDateDisplay(bookingCheckin))
    ), /* @__PURE__ */ React.createElement(
      "div",
      {
        className: `dp-step-pill ${datePickerStep === "checkout" ? "active" : ""}`,
        onClick: () => setDatePickerStep("checkout")
      },
      /* @__PURE__ */ React.createElement("span", { className: "dp-step-label" }, "2. Check-out"),
      /* @__PURE__ */ React.createElement("span", { className: "dp-step-val" }, formatDateDisplay(bookingCheckout))
    )), (() => {
      const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
      const todayObj = /* @__PURE__ */ new Date();
      const isCurrentMonth = pickerYear === todayObj.getFullYear() && pickerMonth === todayObj.getMonth();
      const firstDayIndex = new Date(pickerYear, pickerMonth, 1).getDay();
      const daysInMonth = new Date(pickerYear, pickerMonth + 1, 0).getDate();
      const cells = [];
      for (let i = 0; i < firstDayIndex; i++) {
        cells.push(/* @__PURE__ */ React.createElement("div", { key: `empty-${i}`, className: "dp-day-cell disabled", style: { opacity: 0 } }));
      }
      for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${pickerYear}-${String(pickerMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        const isPast = dateStr < getTodayISO();
        const isCheckin = dateStr === bookingCheckin;
        const isCheckout = dateStr === bookingCheckout;
        const isInRange = bookingCheckin && bookingCheckout && dateStr > bookingCheckin && dateStr < bookingCheckout;
        let cellClass = "dp-day-cell";
        if (isPast) cellClass += " disabled";
        if (isCheckin || isCheckout) cellClass += " selected";
        if (isInRange) cellClass += " in-range";
        cells.push(
          /* @__PURE__ */ React.createElement(
            "div",
            {
              key: dateStr,
              className: cellClass,
              role: "button",
              "aria-label": formatDateDisplay(dateStr),
              "aria-disabled": isPast,
              tabIndex: isPast ? -1 : 0,
              onKeyDown: (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  e.stopPropagation();
                  e.currentTarget.click();
                }
              },
              onClick: () => {
                if (isPast) return;
                if (datePickerStep === "checkin") {
                  setBookingCheckin(dateStr);
                  setDatePickerStep("checkout");
                  if (!bookingCheckout || bookingCheckout <= dateStr) {
                    setBookingCheckout(addDays(dateStr, 1));
                  }
                } else {
                  if (dateStr <= bookingCheckin) {
                    setBookingCheckin(dateStr);
                    setBookingCheckout(addDays(dateStr, 1));
                  } else {
                    setBookingCheckout(dateStr);
                    setDatePickerOpen(false);
                  }
                }
              }
            },
            day
          )
        );
      }
      return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "dp-header" }, /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "dp-nav-btn",
          disabled: isCurrentMonth,
          onClick: () => {
            if (pickerMonth === 0) {
              setPickerMonth(11);
              setPickerYear((y) => y - 1);
            } else {
              setPickerMonth((m) => m - 1);
            }
          }
        },
        "‹"
      ), /* @__PURE__ */ React.createElement("div", { className: "dp-month-title" }, monthNames[pickerMonth], " ", pickerYear), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "dp-nav-btn",
          onClick: () => {
            if (pickerMonth === 11) {
              setPickerMonth(0);
              setPickerYear((y) => y + 1);
            } else {
              setPickerMonth((m) => m + 1);
            }
          }
        },
        "›"
      )), /* @__PURE__ */ React.createElement("div", { className: "dp-grid", style: { marginBottom: "6px" } }, ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => /* @__PURE__ */ React.createElement("div", { key: d, className: "dp-day-header" }, d))), /* @__PURE__ */ React.createElement("div", { className: "dp-grid" }, cells), /* @__PURE__ */ React.createElement("div", { className: "dp-footer" }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "6px", flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "btn-join",
          style: { fontSize: "9px", padding: "5px 9px" },
          onClick: () => {
            setBookingCheckin(getTodayISO());
            setBookingCheckout(addDays(getTodayISO(), 1));
            setDatePickerOpen(false);
          }
        },
        "1 Night (Today)"
      ), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "btn-join",
          style: { fontSize: "9px", padding: "5px 9px" },
          onClick: () => {
            const friday = addDays(getTodayISO(), (5 - (/* @__PURE__ */ new Date()).getDay() + 7) % 7);
            setBookingCheckin(friday);
            setBookingCheckout(addDays(friday, 2));
            setDatePickerOpen(false);
          }
        },
        "Weekend (Fri–Sun)"
      )), /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "btn-primary",
          style: { fontSize: "10px", padding: "6px 14px" },
          onClick: () => setDatePickerOpen(false)
        },
        "Apply"
      )));
    })())
  ), /* @__PURE__ */ React.createElement("div", { className: "booking-field", style: { position: "relative" }, ...pressable(() => {
    setGuestPickerOpen(!guestPickerOpen);
    setDatePickerOpen(false);
  }), "aria-expanded": guestPickerOpen }, /* @__PURE__ */ React.createElement("span", { className: "booking-label" }, "Guests"), /* @__PURE__ */ React.createElement("div", { className: "booking-value", style: { display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", userSelect: "none" } }, /* @__PURE__ */ React.createElement("span", null, bookingRooms, " ", bookingRooms > 1 ? "Rooms" : "Room", " · ", bookingAdults, " ", bookingAdults > 1 ? "Adults" : "Adult", bookingChildren > 0 ? ` · ${bookingChildren} Child` : ""), /* @__PURE__ */ React.createElement("span", { style: { fontSize: "9px", color: "var(--gold2)", marginLeft: "8px" } }, "▼")), guestPickerOpen && /* @__PURE__ */ React.createElement("div", { className: "guest-popover", onClick: (e) => e.stopPropagation() }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-sans)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--gold2)", paddingBottom: "6px", borderBottom: "1px solid rgba(255,255,255,0.1)" } }, "Rooms & Guests"), /* @__PURE__ */ React.createElement("div", { className: "guest-row" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "guest-row-label" }, "Rooms"), /* @__PURE__ */ React.createElement("div", { className: "guest-row-sub" }, "Max 4 suites")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: "8px" } }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "guest-counter-btn", disabled: bookingRooms <= 1, onClick: () => changeRooms(bookingRooms - 1) }, "−"), /* @__PURE__ */ React.createElement("span", { className: "guest-counter-val" }, bookingRooms), /* @__PURE__ */ React.createElement("button", { type: "button", className: "guest-counter-btn", disabled: bookingRooms >= 4, onClick: () => changeRooms(bookingRooms + 1) }, "+"))), /* @__PURE__ */ React.createElement("div", { className: "guest-row" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "guest-row-label" }, "Adults"), /* @__PURE__ */ React.createElement("div", { className: "guest-row-sub" }, "Ages 12+")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: "8px" } }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "guest-counter-btn", disabled: bookingAdults <= 1, onClick: () => changeGuests(bookingAdults - 1, bookingChildren) }, "−"), /* @__PURE__ */ React.createElement("span", { className: "guest-counter-val" }, bookingAdults), /* @__PURE__ */ React.createElement("button", { type: "button", className: "guest-counter-btn", disabled: guests >= MAX_GUESTS, onClick: () => changeGuests(bookingAdults + 1, bookingChildren) }, "+"))), /* @__PURE__ */ React.createElement("div", { className: "guest-row" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "guest-row-label" }, "Children"), /* @__PURE__ */ React.createElement("div", { className: "guest-row-sub" }, "Ages 0–11")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: "8px" } }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "guest-counter-btn", disabled: bookingChildren <= 0, onClick: () => changeGuests(bookingAdults, bookingChildren - 1) }, "−"), /* @__PURE__ */ React.createElement("span", { className: "guest-counter-val" }, bookingChildren), /* @__PURE__ */ React.createElement("button", { type: "button", className: "guest-counter-btn", disabled: guests >= MAX_GUESTS, onClick: () => changeGuests(bookingAdults, bookingChildren + 1) }, "+"))), capacityNotice && /* @__PURE__ */ React.createElement("div", { className: "capacity-notice-box", role: "status" }, capacityNotice), /* @__PURE__ */ React.createElement(
    "button",
    {
      type: "button",
      className: "btn-primary",
      style: { width: "100%", justifyContent: "center", fontSize: "10px", padding: "8px" },
      onClick: () => setGuestPickerOpen(false)
    },
    "Done"
  ))), /* @__PURE__ */ React.createElement(
    "button",
    {
      className: "btn-primary",
      onClick: () => openReserve(),
      style: { flexShrink: 0 }
    },
    "Check Availability"
  ))), /* @__PURE__ */ React.createElement("section", { id: "homestay", style: { background: "var(--offwhite)", padding: "6rem 2rem" } }, /* @__PURE__ */ React.createElement("div", { style: { maxWidth: "var(--max-w)", margin: "0 auto" } }, /* @__PURE__ */ React.createElement("div", { className: "heading", "data-center": "1", style: { textAlign: "center", marginBottom: "3.5rem" } }, /* @__PURE__ */ React.createElement("div", { className: "section-eyebrow", style: { justifyContent: "center" } }, "The Sanctuary Experience"), /* @__PURE__ */ React.createElement("h2", { className: "section-title" }, "The Hill Serenity Homestay"), /* @__PURE__ */ React.createElement("span", { className: "gold-rule gold-rule-center" }), /* @__PURE__ */ React.createElement("p", { className: "section-body", style: { maxWidth: "620px", margin: "0 auto" } }, "A three-storey house in the Chafi valley, where quiet rooms, pine-covered hills and easy hospitality come together.")), /* @__PURE__ */ React.createElement("div", { className: "card-grid-3" }, HOMESTAY_PILLARS.map((d, i) => /* @__PURE__ */ React.createElement("div", { key: d.name, className: "reveal" }, /* @__PURE__ */ React.createElement("div", { className: "dest-card", ...pressable(() => setViewer({ items: HOMESTAY_PILLARS, start: i, action: "Reserve a Stay" })) }, /* @__PURE__ */ React.createElement("div", { className: "dest-card-img-wrap" }, /* @__PURE__ */ React.createElement("img", { src: d.img, alt: d.name }), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", top: "1rem", left: "1rem" } }, /* @__PURE__ */ React.createElement("span", { className: "badge" }, d.tag))), /* @__PURE__ */ React.createElement("div", { className: "dest-card-body" }, /* @__PURE__ */ React.createElement("div", { className: "dest-card-tag" }, d.location), /* @__PURE__ */ React.createElement("div", { className: "dest-card-name" }, d.name), /* @__PURE__ */ React.createElement("div", { className: "dest-card-desc" }, d.desc), /* @__PURE__ */ React.createElement("span", { className: "text-link" }, d.actionText)))))))), /* @__PURE__ */ React.createElement("section", { id: "nearby", className: "nearby-section", style: { position: "relative", padding: "6rem 2rem", overflow: "hidden", background: "var(--navy)" } }, /* @__PURE__ */ React.createElement("div", { className: "nearby-bg", style: {
    position: "absolute",
    inset: "-10% 0",
    backgroundImage: "url('assets/site/collage.webp')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    opacity: 0.45,
    zIndex: 0
  } }), /* @__PURE__ */ React.createElement("div", { style: {
    position: "absolute",
    inset: 0,
    background: "linear-gradient(to bottom, rgba(14,22,32,0.88) 0%, rgba(14,22,32,0.62) 30%, rgba(14,22,32,0.62) 70%, rgba(14,22,32,0.92) 100%)",
    zIndex: 0
  } }), /* @__PURE__ */ React.createElement("div", { style: { maxWidth: "var(--max-w)", margin: "0 auto", position: "relative", zIndex: 1 } }, /* @__PURE__ */ React.createElement("div", { className: "heading", style: { display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1.5rem" } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "section-eyebrow", style: { color: "var(--gold2)" } }, "Nearby Excursions & Pilgrimages"), /* @__PURE__ */ React.createElement("h2", { className: "section-title section-title-light" }, "Places to Visit Around ", /* @__PURE__ */ React.createElement("em", { style: { color: "var(--gold2)" } }, "The Sanctuary")), /* @__PURE__ */ React.createElement("span", { className: "gold-rule" }), /* @__PURE__ */ React.createElement("p", { className: "section-body section-body-light", style: { maxWidth: "640px" } }, "From Chafi you can reach temples, lakes and high ridges, and be back for a quiet evening. Distances are by road and approximate.")), /* @__PURE__ */ React.createElement("button", { className: "btn-primary heading-btn", onClick: () => openReserve({ note: "Please help me plan day trips nearby." }), style: { alignSelf: "flex-end", fontSize: "10.5px", padding: "11px 22px" } }, "Plan Excursion with Concierge →")), /* @__PURE__ */ React.createElement("div", { className: "card-grid-4" }, NEARBY_ATTRACTIONS.map((loc, i) => /* @__PURE__ */ React.createElement("div", { key: i, className: "reveal" }, /* @__PURE__ */ React.createElement("div", { className: "offer-card", ...pressable(() => setViewer({ items: NEARBY_ATTRACTIONS, start: i, action: "Plan This Visit" })), style: { position: "relative", cursor: "pointer" } }, /* @__PURE__ */ React.createElement("div", { className: "offer-card-img-wrap", style: { position: "relative" } }, /* @__PURE__ */ React.createElement("img", { src: loc.img, alt: loc.name }), /* @__PURE__ */ React.createElement("div", { style: {
    position: "absolute",
    top: "0.75rem",
    left: "0.75rem",
    background: "var(--navy)",
    color: "var(--gold2)",
    fontFamily: "var(--font-sans)",
    fontSize: "9px",
    fontWeight: 700,
    letterSpacing: "0.16em",
    textTransform: "uppercase",
    padding: "4px 9px",
    display: "flex",
    alignItems: "center",
    gap: "6px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.3)"
  } }, /* @__PURE__ */ React.createElement("span", null, "📍 ", loc.distance))), /* @__PURE__ */ React.createElement("div", { className: "offer-card-body", style: { padding: "1.5rem" } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-sans)", fontSize: "9.5px", fontWeight: 600, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)", marginBottom: "0.35rem" } }, loc.category), /* @__PURE__ */ React.createElement("div", { className: "offer-card-title", style: { fontSize: "1.12rem", lineHeight: 1.3, marginBottom: "0.6rem" } }, loc.name), /* @__PURE__ */ React.createElement("div", { className: "offer-card-desc", style: { fontSize: "12px", lineHeight: 1.75, marginBottom: "1rem" } }, loc.desc), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "0.75rem", borderTop: "1px solid var(--border)" } }, /* @__PURE__ */ React.createElement("span", { style: { fontFamily: "var(--font-sans)", fontSize: "10px", color: "var(--gold3)", fontWeight: 600, letterSpacing: "0.06em" } }, "★ ", loc.highlight), /* @__PURE__ */ React.createElement("span", { className: "text-link text-link-gold", style: { fontSize: "10px" } }, "Plan Visit →"))))))))), /* @__PURE__ */ React.createElement("section", { id: "our-story", style: { background: "var(--cream)", padding: "7rem 2rem" } }, /* @__PURE__ */ React.createElement("div", { className: "story-grid" }, /* @__PURE__ */ React.createElement("div", { className: "heading" }, /* @__PURE__ */ React.createElement("div", { className: "section-eyebrow" }, "Our Story"), /* @__PURE__ */ React.createElement("h2", { className: "section-title" }, "A White House in ", /* @__PURE__ */ React.createElement("em", null, "the Kumaon Hills.")), /* @__PURE__ */ React.createElement("span", { className: "gold-rule" }), /* @__PURE__ */ React.createElement("p", { className: "section-body", style: { marginBottom: "1.25rem" } }, "The Hill Serenity stands in Chafi, a village on the Kalsa river in Nainital district. White walls, wide glass and a red gabled roof, with a balcony for the view and a long terrace for everyone to share."), /* @__PURE__ */ React.createElement("p", { className: "section-body", style: { marginBottom: "2.5rem" } }, "We chose the quiet side of the hills. The lakes are close and Kainchi Dham is a morning's drive, but when the day-trippers go home you are already here."), /* @__PURE__ */ React.createElement("div", { style: { paddingTop: "1.5rem", borderTop: "1px solid var(--border)", marginTop: "1rem" } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-sans)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "var(--gold3)", marginBottom: "0.85rem" } }, "Nearby Locations & Distances from Hotel"), /* @__PURE__ */ React.createElement("div", { style: { overflowX: "auto" } }, /* @__PURE__ */ React.createElement("table", { className: "distance-table", style: { width: "100%", borderCollapse: "collapse", fontFamily: "var(--font-sans)", fontSize: "11px", textAlign: "left" } }, /* @__PURE__ */ React.createElement("thead", null, /* @__PURE__ */ React.createElement("tr", { style: { borderBottom: "1.5px solid var(--border)", color: "var(--navy)", fontSize: "9.5px", letterSpacing: "0.14em", textTransform: "uppercase", fontWeight: 700 } }, /* @__PURE__ */ React.createElement("th", { style: { padding: "6px 8px 6px 0" } }, "Destination"), /* @__PURE__ */ React.createElement("th", { style: { padding: "6px 8px", whiteSpace: "nowrap" } }, "Distance"), /* @__PURE__ */ React.createElement("th", { style: { padding: "6px 0 6px 8px" } }, "Highlights"))), /* @__PURE__ */ React.createElement("tbody", null, NEARBY_ATTRACTIONS.map((row, idx) => /* @__PURE__ */ React.createElement("tr", { key: idx, className: "distance-row", style: { borderBottom: "1px solid rgba(226,221,214,0.6)" } }, /* @__PURE__ */ React.createElement("td", { style: { padding: "7px 8px 7px 0", color: "var(--navy)", fontWeight: 600 } }, /* @__PURE__ */ React.createElement("button", { className: "row-link", onClick: () => setViewer({ items: NEARBY_ATTRACTIONS, start: idx, action: "Plan This Visit" }) }, row.name)), /* @__PURE__ */ React.createElement("td", { style: { padding: "7px 8px", color: "var(--gold3)", fontWeight: 700, whiteSpace: "nowrap" } }, row.distance), /* @__PURE__ */ React.createElement("td", { style: { padding: "7px 0 7px 8px", color: "var(--text-light)", fontSize: "10.5px" } }, row.row)))))))), /* @__PURE__ */ React.createElement("button", { className: "story-photo", onClick: () => setViewer({ items: HOUSE_PHOTOS, start: 0, action: "Reserve a Stay" }) }, /* @__PURE__ */ React.createElement("span", { className: "story-frame" }, /* @__PURE__ */ React.createElement("img", { src: "assets/site/house.webp", alt: "The Hill Serenity at dusk", className: "vision-img" })), /* @__PURE__ */ React.createElement("span", { className: "story-label" }, "View House Photos →")))), /* @__PURE__ */ React.createElement("section", { id: "contact", style: { background: "var(--cream)", padding: "6rem 2rem" } }, /* @__PURE__ */ React.createElement("div", { className: "heading", "data-center": "1", style: { maxWidth: "860px", margin: "0 auto", textAlign: "center" } }, /* @__PURE__ */ React.createElement("div", { className: "section-eyebrow", style: { justifyContent: "center" } }, "Get in Touch"), /* @__PURE__ */ React.createElement("h2", { className: "section-title" }, "Begin Your ", /* @__PURE__ */ React.createElement("em", null, "Journey to the Hills")), /* @__PURE__ */ React.createElement("span", { className: "gold-rule gold-rule-center" }), /* @__PURE__ */ React.createElement("p", { className: "section-body", style: { maxWidth: "480px", margin: "0 auto 2.5rem" } }, "Tell us when you would like to come. We will reply with the rooms we have and the rate."), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("button", { className: "btn-primary", onClick: () => openReserve() }, "Reserve a Stay"), /* @__PURE__ */ React.createElement("a", { href: "mailto:" + EMAIL, className: "btn-join" }, "Email Us"), /* @__PURE__ */ React.createElement("a", { href: "https://maps.app.goo.gl/3wiknEp5PKnJ9Vbb9", target: "_blank", rel: "noopener noreferrer", className: "btn-join" }, "Find Us on Maps ↗")))), /* @__PURE__ */ React.createElement("footer", { className: "ths-footer" }, /* @__PURE__ */ React.createElement("div", { className: "footer-top" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "footer-brand-name" }, "The Hill Serenity"), /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "var(--font-sans)", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gold2)", marginBottom: "0.75rem", fontWeight: 600 } }, "Homestay & Sanctuary"), /* @__PURE__ */ React.createElement("p", { style: { fontSize: "12.5px", color: "rgba(255,255,255,0.45)", lineHeight: 1.9, maxWidth: "260px" } }, "South Gola Range, Village Chafi, Near Kalsa River Bridge, Bhowali Tehsil, Nainital, Uttarakhand 263136"), /* @__PURE__ */ React.createElement("p", { style: { fontSize: "12px", color: "rgba(255,255,255,0.35)", marginTop: "0.75rem" } }, /* @__PURE__ */ React.createElement("a", { href: "mailto:" + EMAIL }, "✉ ", EMAIL))), [
    { title: "Explore", links: [["#homestay", "The Homestay"], ["#nearby", "Nearby Places"], ["#our-story", "Our Story"], ["#contact", "Contact Us"]] },
    { title: "Stay", links: [
      [() => setViewer({ items: HOMESTAY_PILLARS, start: 0, action: "Reserve a Stay" }), "Boutique Suites"],
      [() => openReserve({ stay: "Seasonal Package" }), "Seasonal Packages"],
      [() => openReserve({ stay: "Kainchi Dham Pilgrimage Stay" }), "Pilgrimage Stays"],
      [() => openReserve({ stay: "Private Dining" }), "Private Dining"],
      [() => openReserve({ stay: "Wellness Retreat" }), "Wellness Retreats"]
    ] },
    { title: "Connect", links: [
      [() => setMemberOpen(true), "Membership"],
      [`mailto:${EMAIL}?subject=Press%20enquiry`, "Press & Media"],
      ["#contact", "Contact Us"],
      [MAP, "Google Maps ↗"]
    ] }
  ].map((col) => /* @__PURE__ */ React.createElement("div", { key: col.title }, /* @__PURE__ */ React.createElement("div", { className: "footer-col-title" }, col.title), col.links.map(
    ([to, label]) => typeof to === "function" ? /* @__PURE__ */ React.createElement("button", { key: label, className: "footer-link", onClick: to }, label) : /* @__PURE__ */ React.createElement("a", { key: label, href: to, className: "footer-link", target: to.startsWith("http") ? "_blank" : void 0, rel: to.startsWith("http") ? "noopener noreferrer" : void 0 }, label)
  )))), /* @__PURE__ */ React.createElement("div", { className: "footer-bottom" }, /* @__PURE__ */ React.createElement("span", null, "© ", (/* @__PURE__ */ new Date()).getFullYear(), " The Hill Serenity. All rights reserved."), /* @__PURE__ */ React.createElement("span", { style: { color: "rgba(255,255,255,0.25)" } }, "Chafi, Nainital, Uttarakhand"))), reserveOpen && /* @__PURE__ */ React.createElement(Modal, { onClose: () => setReserve(false), label: "Reserve a Stay" }, /* @__PURE__ */ React.createElement("div", { className: "modal-header" }, /* @__PURE__ */ React.createElement("div", { className: "modal-kicker" }, "The Hill Serenity · Chafi, Nainital"), /* @__PURE__ */ React.createElement("h2", null, "Reserve a Stay"), /* @__PURE__ */ React.createElement("span", { className: "gold-rule" })), /* @__PURE__ */ React.createElement("div", { className: "modal-body" }, sentLink ? /* @__PURE__ */ React.createElement("div", { className: "sent" }, /* @__PURE__ */ React.createElement("div", { className: "sent-mark" }, "✦"), /* @__PURE__ */ React.createElement("h3", null, "Your Request Is Ready"), /* @__PURE__ */ React.createElement("p", null, "WhatsApp should now be open with your request written out. Press send there, and we will reply to confirm your room and rate. Your stay is booked once we confirm."), /* @__PURE__ */ React.createElement("div", { className: "sent-actions" }, /* @__PURE__ */ React.createElement("a", { className: "btn-primary", href: sentLink, target: "_blank", rel: "noopener noreferrer" }, "Open WhatsApp Again"), /* @__PURE__ */ React.createElement("button", { className: "btn-join", onClick: () => setSentLink("") }, "Edit Request"))) : /* @__PURE__ */ React.createElement("form", { onSubmit: handleReserve, onChange: () => setFormError("") }, /* @__PURE__ */ React.createElement("div", { className: "itinerary" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "itinerary-label" }, "Selected Itinerary"), /* @__PURE__ */ React.createElement("div", null, formatDateDisplay(bookingCheckin), " → ", formatDateDisplay(bookingCheckout), " · ", nights > 0 ? plural(nights, "night") + " · " : "", plural(bookingRooms, "room"), " · ", plural(guests, "guest"))), /* @__PURE__ */ React.createElement("span", null, "No payment now")), /* @__PURE__ */ React.createElement("div", { className: "form-grid" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "form-label", htmlFor: "f-name" }, "Full Name *"), /* @__PURE__ */ React.createElement("input", { id: "f-name", name: "name", required: true, placeholder: "Your name", autoComplete: "name", className: "form-input" })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "form-label", htmlFor: "f-phone" }, "WhatsApp / Phone *"), /* @__PURE__ */ React.createElement("input", { id: "f-phone", type: "tel", name: "phone", required: true, placeholder: "Enter your phone number", autoComplete: "tel", className: "form-input" })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "form-label", htmlFor: "f-in" }, "Check-in Date"), /* @__PURE__ */ React.createElement("input", { id: "f-in", type: "date", value: bookingCheckin, min: getTodayISO(), onChange: (e) => changeCheckin(e.target.value), className: "form-input" })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "form-label", htmlFor: "f-out" }, "Check-out Date"), /* @__PURE__ */ React.createElement("input", { id: "f-out", type: "date", value: bookingCheckout, min: addDays(bookingCheckin, 1), onChange: (e) => e.target.value && setBookingCheckout(e.target.value), className: "form-input" })), /* @__PURE__ */ React.createElement("div", { className: "room-guest-selector-card form-full" }, /* @__PURE__ */ React.createElement("div", { className: "selector-head" }, /* @__PURE__ */ React.createElement("span", null, "Rooms & Guests"), /* @__PURE__ */ React.createElement("span", { className: "capacity-pill-highlight" }, "Max ", PER_ROOM, " people per room")), /* @__PURE__ */ React.createElement("div", { className: "selector-grid" }, [
    ["Rooms", `Up to ${bookingRooms * PER_ROOM} guests`, bookingRooms, () => changeRooms(bookingRooms - 1), () => changeRooms(bookingRooms + 1), bookingRooms <= 1, bookingRooms >= MAX_ROOMS],
    ["Adults", "Ages 12+", bookingAdults, () => changeGuests(bookingAdults - 1, bookingChildren), () => changeGuests(bookingAdults + 1, bookingChildren), bookingAdults <= 1, guests >= MAX_GUESTS],
    ["Children", "Ages 0–11", bookingChildren, () => changeGuests(bookingAdults, bookingChildren - 1), () => changeGuests(bookingAdults, bookingChildren + 1), bookingChildren <= 0, guests >= MAX_GUESTS]
  ].map(([name, sub, n, less, more, noLess, noMore]) => /* @__PURE__ */ React.createElement("div", { className: "selector-control-box", key: name }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "selector-control-label" }, name), /* @__PURE__ */ React.createElement("div", { className: "selector-control-sub" }, sub)), /* @__PURE__ */ React.createElement("div", { className: "counter-btn-group" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "counter-action-btn", "aria-label": `Fewer ${name.toLowerCase()}`, disabled: noLess, onClick: less }, "−"), /* @__PURE__ */ React.createElement("span", { className: "counter-action-value", key: n }, n), /* @__PURE__ */ React.createElement("button", { type: "button", className: "counter-action-btn", "aria-label": `More ${name.toLowerCase()}`, disabled: noMore, onClick: more }, "+"))))), capacityNotice && /* @__PURE__ */ React.createElement("div", { className: "capacity-notice-box", role: "status" }, /* @__PURE__ */ React.createElement("span", null, "ⓘ"), " ", capacityNotice)), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "form-label", htmlFor: "f-stay" }, "Interest / Package"), /* @__PURE__ */ React.createElement("select", { id: "f-stay", value: stay, onChange: (e) => setStay(e.target.value), className: "form-input" }, STAYS.map((x) => /* @__PURE__ */ React.createElement("option", { key: x }, x)))), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("label", { className: "form-label", htmlFor: "f-email" }, "Email (optional)"), /* @__PURE__ */ React.createElement("input", { id: "f-email", type: "email", name: "email", placeholder: "you@email.com", autoComplete: "email", className: "form-input" })), /* @__PURE__ */ React.createElement("div", { className: "form-full" }, /* @__PURE__ */ React.createElement("label", { className: "form-label", htmlFor: "f-notes" }, "Special Requests / Notes"), /* @__PURE__ */ React.createElement("textarea", { id: "f-notes", rows: "3", value: notes, onChange: (e) => setNotes(e.target.value), placeholder: "Arrival time, food needs, places to visit...", className: "form-input" }))), formError && /* @__PURE__ */ React.createElement("div", { className: "verification-alert-banner", role: "alert" }, formError), /* @__PURE__ */ React.createElement("div", { className: "form-foot" }, /* @__PURE__ */ React.createElement("button", { type: "submit", className: "btn-primary" }, "Confirm Enquiry via WhatsApp 💬"), /* @__PURE__ */ React.createElement("span", null, "Booked once we confirm on WhatsApp"))))), memberOpen && /* @__PURE__ */ React.createElement(Modal, { onClose: () => setMemberOpen(false), label: "Join Us", width: "520px" }, /* @__PURE__ */ React.createElement("div", { className: "modal-header" }, /* @__PURE__ */ React.createElement("div", { className: "modal-kicker" }, "Sanctuary Circle"), /* @__PURE__ */ React.createElement("h2", null, "Join Us"), /* @__PURE__ */ React.createElement("span", { className: "gold-rule" })), /* @__PURE__ */ React.createElement("form", { className: "modal-body", onSubmit: handleJoin }, /* @__PURE__ */ React.createElement("p", { className: "section-body", style: { marginBottom: "1.5rem" } }, "Ask to hear about new rooms and offers. We add you when your WhatsApp message arrives."), /* @__PURE__ */ React.createElement("label", { className: "form-label", htmlFor: "j-name" }, "Your Name"), /* @__PURE__ */ React.createElement("input", { id: "j-name", name: "name", required: true, autoComplete: "name", placeholder: "Your name", className: "form-input", style: { marginBottom: "1.5rem" } }), /* @__PURE__ */ React.createElement("button", { className: "btn-primary", style: { width: "100%", justifyContent: "center" } }, "Join on WhatsApp"))), viewer && /* @__PURE__ */ React.createElement(Viewer, { ...viewer, onClose: () => setViewer(null), onAction: (it) => openReserve({ stay: it.stay, note: it.note || (it.category ? `I would like to visit ${it.name}.` : "") }) }));
}
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(/* @__PURE__ */ React.createElement(App, null));
