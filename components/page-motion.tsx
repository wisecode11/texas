"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

type Scene = (el: HTMLElement) => void | (() => void);
const find = (el: Element, s: string) => [...el.querySelectorAll<HTMLElement>(s)];
/** Scrub through a tall section whose content is pinned. */
const pinned = (el: Element) => ({ trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true });
/** Scrub while something crosses the screen. */
const passing = (el: Element, start = "top bottom", end = "bottom top") => ({ trigger: el, start, end, scrub: 0.6, invalidateOnRefresh: true });

/** Scenes that need a large screen, named by data-fx. */
const wide: Record<string, Scene> = {
  /** Home: the full-screen photo draws in to a frame, and the next section appears beside it. */
  window(el) {
    const q = gsap.utils.selector(el);
    gsap.set(q("[data-hero-next] > *"), { y: 80, opacity: 0 });
    gsap.set(q("[data-hero-swap]"), { opacity: 0 });
    gsap.timeline({ defaults: { ease: "power2.inOut" }, scrollTrigger: pinned(el) })
      .to(q("[data-hero-text]"), { y: -90, opacity: 0, duration: 0.3 }, 0)
      .fromTo(q("[data-hero-photo]"), { clipPath: "inset(0svh 0vw 0svh 0vw)" }, { clipPath: "inset(17svh 5vw 9svh 52vw)", duration: 0.7 }, 0)
      .to(q("[data-hero-swap]"), { opacity: 1, duration: 0.35 }, 0.3)
      .to(q("[data-hero-shade]"), { opacity: 0, duration: 0.5 }, 0.1)
      .to(q("[data-hero-next] > *"), { y: 0, opacity: 1, stagger: 0.07, duration: 0.3, ease: "power2.out" }, 0.52)
      .to({}, { duration: 0.22 });
  },
  /** Home specialties: the next name lights up and its photo rises over the last, by scroll or by pointer. */
  stage(el) {
    const names = find(el, "[data-stage-name]"), pics = find(el, "[data-stage-pic]");
    const bar = el.querySelector("[data-stage-bar]"), count = el.querySelector("[data-stage-count]");
    let now = -1;
    const show = (n: number) => {
      if (n === now) return;
      now = n;
      names.forEach((x, i) => { x.dataset.on = String(i === n); });
      pics.forEach((x, i) => {
        gsap.to(x, { clipPath: i <= n ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)", duration: 1, ease: "power3.inOut", overwrite: true });
        gsap.to(x.querySelector("img"), { scale: i === n ? 1 : 1.15, duration: 1.4, ease: "power3.out", overwrite: true });
      });
      gsap.to(bar, { scaleX: (n + 1) / names.length, duration: 0.8, ease: "power3.inOut" });
      if (count) count.textContent = `0${n + 1}`;
    };
    show(0);
    const st = ScrollTrigger.create({ trigger: el, start: "top top", end: "bottom bottom", onUpdate: (s) => show(Math.min(names.length - 1, Math.floor(s.progress * names.length))) });
    const hover = names.map((x, i) => { const h = () => show(i); x.addEventListener("pointerenter", h); return () => x.removeEventListener("pointerenter", h); });
    return () => { st.kill(); hover.forEach((u) => u()); pics.forEach((x, i) => gsap.set(x, { clearProps: "all", clipPath: i ? "inset(100% 0% 0% 0%)" : "none" })); };
  },
  /** Services: the page travels sideways. */
  track(el) {
    const row = el.querySelector<HTMLElement>("[data-track]")!;
    const far = () => row.scrollWidth - innerWidth;
    const size = () => { el.style.height = `${far() + innerHeight}px`; };
    size();
    ScrollTrigger.addEventListener("refreshInit", size);
    const move = gsap.to(row, { x: () => -far(), ease: "none", scrollTrigger: { ...pinned(el), scrub: 0.4 } });
    for (const p of find(row, "[data-panel]")) {
      const img = p.querySelector("img");
      if (img) gsap.fromTo(img, { xPercent: -9 }, { xPercent: 9, ease: "none", scrollTrigger: { trigger: p, containerAnimation: move, start: "left right", end: "right left", scrub: true } });
      gsap.from(find(p, "[data-item]"), { x: 120, opacity: 0, stagger: 0.06, ease: "power2.out", scrollTrigger: { trigger: p, containerAnimation: move, start: "left 80%", end: "left 25%", scrub: true } });
    }
    // Links, and the keyboard, to panels further along
    const show = (p: HTMLElement) => scrollTo({ top: el.offsetTop + Math.min(p.offsetLeft, far()) });
    const click = (e: Event) => {
      const id = (e.target as Element).closest("a")?.getAttribute("href");
      const p = id?.startsWith("#") && row.querySelector<HTMLElement>(id);
      if (p) { e.preventDefault(); show(p); }
    };
    const focus = (e: FocusEvent) => {
      const t = e.target as HTMLElement, p = t.closest<HTMLElement>("[data-panel]");
      const b = t.getBoundingClientRect();
      if (p && (b.left < 0 || b.right > innerWidth)) show(p);
    };
    el.addEventListener("click", click);
    row.addEventListener("focusin", focus);
    return () => {
      ScrollTrigger.removeEventListener("refreshInit", size);
      el.removeEventListener("click", click);
      row.removeEventListener("focusin", focus);
      el.style.height = "";
    };
  },
};

/** Scenes for every screen size. */
const any: Record<string, Scene> = {
  /** Home reviews: two rows of cards slide against each other with the scroll. */
  belts(el) {
    find(el, "[data-row]").forEach((row, i) => {
      const far = () => -(row.scrollWidth - innerWidth) * 0.55;
      gsap.fromTo(row, { x: () => (i ? far() : 0) }, { x: () => (i ? 0 : far()), ease: "none", scrollTrigger: passing(el) });
    });
  },
  /** Home: the photo opens sideways from the middle line while the three words drop in one by one. */
  split(el) {
    const q = gsap.utils.selector(el);
    const photo = q("[data-split-photo]");
    gsap.fromTo(photo, { clipPath: "inset(0% 0% 0% 100%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: passing(el, "top 85%", "top 20%") });
    gsap.fromTo(q("[data-split-photo] img"), { scale: 1.3 }, { scale: 1, ease: "none", scrollTrigger: passing(el, "top 85%", "bottom top") });
    gsap.from(q("[data-word]"), { yPercent: 60, opacity: 0, duration: 1.1, stagger: 0.16, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 65%" } });
    gsap.from(q("[data-item]"), { y: 40, opacity: 0, duration: 1, stagger: 0.12, delay: 0.45, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 65%" } });
  },
  /** Home: the photo opens from its centre like a lens. */
  iris(el) {
    gsap.fromTo(el, { clipPath: "circle(6% at 50% 50%)" }, { clipPath: "circle(75% at 50% 50%)", ease: "none", scrollTrigger: passing(el, "top 90%", "top 15%") });
  },
  /** Home: a grid that settles outwards from its middle. */
  wave(el) {
    gsap.from(el.children, { scale: 0.4, opacity: 0, filter: "blur(14px)", duration: 0.9, ease: "power3.out", stagger: { grid: "auto", from: "center", amount: 0.7 }, clearProps: "all", scrollTrigger: { trigger: el, start: "top 80%" } });
  },
  /** Home: blinds turn aside to show the photo. */
  blinds(el) {
    gsap.fromTo(find(el, "[data-slat]"), { scaleX: 1 }, { scaleX: 0, ease: "power1.inOut", stagger: 0.12, scrollTrigger: passing(el, "top 75%", "top 5%") });
  },
  /** Compounding: the photo comes forward while the two lines of the title part. */
  zoom(el) {
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: passing(el, "top top", "bottom top") });
    tl.to(el.querySelector("img"), { scale: 1.35 }, 0);
    find(el, "[data-part]").forEach((x, i) => tl.to(x, { x: i % 2 ? "22vw" : "-22vw", opacity: 0 }, 0));
  },
  /** Compounding: a photo unfolds from a line down its middle. */
  unfold(el) {
    gsap.fromTo(el, { clipPath: "inset(0% 50% 0% 50%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: passing(el, "top 85%", "top 10%") });
  },
  /** Testimonials: the words of a quote light up as it is read. */
  read(el) {
    SplitText.create(el, {
      type: "words", autoSplit: true,
      onSplit: (s) => gsap.from(s.words, { opacity: 0.18, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 75%", end: "bottom 45%", scrub: 0.5 } }),
    });
  },
  /** Blog: rows slide in from alternate sides, their photos against them. */
  rows(el) {
    [...el.children].forEach((row, i) => {
      const way = i % 2 ? 1 : -1, st = passing(row, "top bottom", "top 55%");
      gsap.fromTo(find(row, "[data-words]"), { x: `${way * 22}vw`, opacity: 0 }, { x: 0, opacity: 1, ease: "power1.out", scrollTrigger: st });
      gsap.fromTo(find(row, "[data-photo]"), { x: `${way * -30}vw`, opacity: 0 }, { x: 0, opacity: 1, ease: "power1.out", scrollTrigger: { ...st } });
    });
  },
  /** Blog: a heading that drifts across as the page moves. */
  drift(el) {
    gsap.fromTo(el, { xPercent: 12 }, { xPercent: -42, ease: "none", scrollTrigger: passing(el) });
  },
  /** Contact: the map widens to the edges. */
  widen(el) {
    gsap.fromTo(el, { clipPath: "inset(0% 22% 0% 22%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", scrollTrigger: passing(el, "top bottom", "top 30%") });
  },
  /** Transfer and refill: form rows arrive one after another. */
  form(el) {
    gsap.from(el.children, { x: 60, opacity: 0, duration: 0.9, stagger: 0.09, delay: 0.5, ease: "power3.out", clearProps: "all" });
  },
};

/**
 * Wraps a page and runs its motion: the scenes above by data-fx, and
 *   data-lines   a headline's lines rise into place
 *   data-up      a block rises into place
 * Each page wraps itself in this (rather than a template doing it) so React has finished with the page before GSAP edits it.
 */
export function PageMotion({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const run = (scenes: Record<string, Scene>) => {
      const undo = find(root, "[data-fx]").map((el) => scenes[el.dataset.fx!]?.(el));
      return () => undo.forEach((u) => u?.());
    };
    const mm = gsap.matchMedia();
    // Pinned scenes first: they set the length of the page
    mm.add("(prefers-reduced-motion: no-preference) and (min-width: 64rem)", () => run(wide));
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      for (const el of find(root, "[data-lines]"))
        SplitText.create(el, {
          type: "lines", mask: "lines", linesClass: "ln", autoSplit: true,
          onSplit: (s) => gsap.from(s.lines, { yPercent: 110, duration: 1.25, stagger: 0.12, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 90%" } }),
        });
      for (const el of find(root, "[data-up]"))
        gsap.from(el, { y: 44, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } });
      return run(any);
    });
    // Buttons lean a little towards the pointer
    mm.add("(prefers-reduced-motion: no-preference) and (hover: hover)", () => {
      const off = find(root, ".btn").map((b) => {
        const x = gsap.quickTo(b, "x", { duration: 0.6, ease: "power3" }), y = gsap.quickTo(b, "y", { duration: 0.6, ease: "power3" });
        const move = (e: PointerEvent) => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * 0.22); y((e.clientY - r.top - r.height / 2) * 0.3); };
        const rest = () => { x(0); y(0); };
        b.addEventListener("pointermove", move);
        b.addEventListener("pointerleave", rest);
        return () => { b.removeEventListener("pointermove", move); b.removeEventListener("pointerleave", rest); };
      });
      return () => off.forEach((u) => u());
    });
    return () => mm.revert();
  }, []);

  return <div ref={ref}>{children}</div>;
}
