// Page behaviour: stay tabs, estate plan highlight, mobile drawer, mobile action bar.
// Everything is progressive: without JS all tab panels are shown and the drawer is a native <details>.

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Stay tabs (WAI-ARIA tabs with arrow keys) */
const tablist = document.querySelector<HTMLElement>(".tabs[role=tablist]");
if (tablist) {
  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>("[role=tab]"));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls") ?? ""));
  const select = (i: number, focus = false) => {
    tabs.forEach((t, j) => {
      const on = i === j;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const p = panels[j];
      if (!p) return;
      p.hidden = !on;
      if (on && !reduce) {
        p.classList.remove("is-entering");
        void p.offsetWidth;
        p.classList.add("is-entering");
      }
    });
    if (focus) tabs[i]?.focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      const n = tabs.length;
      if (e.key === "ArrowRight") select((i + 1) % n, true);
      else if (e.key === "ArrowLeft") select((i - 1 + n) % n, true);
      else if (e.key === "Home") select(0, true);
      else if (e.key === "End") select(n - 1, true);
      else return;
      e.preventDefault();
    });
  });
  panels.forEach((p, j) => { if (p && j > 0) p.hidden = true; });
  tablist.dataset.init = "";
}

/* Estate: index item lights up its spot on the plan */
const spots = new Map<string, HTMLElement>();
document.querySelectorAll<HTMLElement>(".spot[data-spot-id]").forEach((s) => spots.set(s.dataset.spotId!, s));
document.querySelectorAll<HTMLAnchorElement>(".places a").forEach((a) => {
  const spot = a.dataset.spot ? spots.get(a.dataset.spot) : undefined;
  const on = () => { a.classList.add("is-active"); spot?.classList.add("is-active"); };
  const off = () => { a.classList.remove("is-active"); spot?.classList.remove("is-active"); };
  a.addEventListener("mouseenter", on);
  a.addEventListener("mouseleave", off);
  a.addEventListener("focus", on);
  a.addEventListener("blur", off);
});

/* Drawer: close after choosing an anchor or on Escape */
const menu = document.querySelector<HTMLDetailsElement>("details.menu");
if (menu) {
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
}

/* Mobile action bar: hidden while the hero (with its own buttons) is on screen */
const bar = document.querySelector<HTMLElement>(".action-bar");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(([e]) => {
    if (e) bar.classList.toggle("is-hidden", e.isIntersecting);
  }, { threshold: 0.15 });
  io.observe(hero);
}
