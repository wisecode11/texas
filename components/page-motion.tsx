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
  /** Home specialties: the row of cards travels left while each card turns in 3D by its distance from the middle. */
  flow(el) {
    const track = el.querySelector<HTMLElement>("[data-flow-track]")!, cards = find(el, "[data-flow-card]");
    const num = el.querySelector("[data-flow-n]"), bar = el.querySelector("[data-flow-bar]");
    const far = () => Math.max(0, track.scrollWidth - innerWidth);
    const size = () => { el.style.height = `${far() + innerHeight * 1.2}px`; };
    size();
    ScrollTrigger.addEventListener("refreshInit", size);
    const turn = () => {
      const mid = innerWidth / 2;
      cards.forEach((c) => {
        const b = c.getBoundingClientRect(), d = (b.left + b.width / 2 - mid) / innerWidth;
        gsap.set(c, { rotationY: gsap.utils.clamp(-28, 28, d * -36), z: -Math.abs(d) * 260, opacity: 1 - Math.min(Math.abs(d) * 0.55, 0.55) });
      });
    };
    gsap.to(track, { x: () => -far(), ease: "none", scrollTrigger: { ...pinned(el), scrub: 0.5, onUpdate: (s) => {
      turn();
      if (num) num.textContent = `0${Math.min(cards.length, Math.floor(s.progress * cards.length) + 1)}`;
      gsap.set(bar, { scaleX: s.progress });
    } } });
    turn();
    return () => { ScrollTrigger.removeEventListener("refreshInit", size); el.style.height = ""; gsap.set(cards, { clearProps: "all" }); };
  },
  /** Home specialties: each card comes out of the distance, holds, then flies past while rings widen behind. */
  zoom3(el) {
    const cards = find(el, "[data-zcard]"), bars = find(el, "[data-zbar]"), rings = find(el, "[data-rings] i");
    gsap.set(cards, { xPercent: -50, yPercent: -50 });
    const tl = gsap.timeline({ scrollTrigger: { ...pinned(el), onUpdate: (s) => {
      rings.forEach((r, k) => { const v = (k / rings.length + s.progress * 2.5) % 1; gsap.set(r, { scale: 0.3 + v * v * 9, opacity: Math.sin(v * Math.PI) * 0.8 }); });
      bars.forEach((b, i) => gsap.set(b, { scaleX: gsap.utils.clamp(0, 1, s.progress * cards.length - i) }));
    } } });
    cards.forEach((c, i) => {
      tl.fromTo(c, { autoAlpha: 0, scale: 0.35, filter: "blur(14px)" }, { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 1, ease: "power2.out" }, i * 2);
      if (i < cards.length - 1) tl.to(c, { autoAlpha: 0, scale: 3, filter: "blur(18px)", duration: 1, ease: "power2.in" }, i * 2 + 1.2);
    });
    tl.to({}, { duration: 0.6 });
    return () => gsap.set(cards, { clearProps: "all" });
  },
  /** Home: the full-screen photo draws in to a frame, and the next section appears beside it. */
  window(el) {
    const q = gsap.utils.selector(el);
    const win = q("[data-hero-window]")[0] as HTMLElement;
    const words = q("[data-hero-words]")[0];
    const split = words ? SplitText.create(words, { type: "words" }) : null;
    if (split) gsap.set(split.words, { opacity: 0.15 });
    // The headline drifts against the pointer; the photos lean the other way
    const box = q("[data-hero-stage]")[0] as HTMLElement, img = q("[data-hero-img]")[0], big = q("[data-hero-big]")[0];
    const ix = gsap.quickTo(img, "x", { duration: 1, ease: "power3" }), iy = gsap.quickTo(img, "y", { duration: 1, ease: "power3" }), bx = gsap.quickTo(big, "x", { duration: 1.4, ease: "power3" });
    const move = (e: PointerEvent) => { const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5; ix(x * -22); iy(y * -14); bx(x * 40); };
    box.addEventListener("pointermove", move);
    gsap.set(img, { scale: 1.06 });
    const corner = () => `${win.offsetWidth / 2}px`;
    gsap.timeline({ scrollTrigger: pinned(el) })
      .to(q("[data-hero-copy]"), { yPercent: -12, opacity: 0, duration: 0.3, ease: "power2.in" }, 0)
      .to(q("[data-hero-big]"), { yPercent: -30, opacity: 0, duration: 0.3 }, 0)
      .to(q("[data-hero-tag]"), { opacity: 0, duration: 0.15 }, 0)
      .fromTo(win, { top: 118, right: () => innerWidth * 0.04, width: () => innerWidth * 0.4, height: () => innerHeight - 150, borderTopLeftRadius: corner, borderTopRightRadius: corner, borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
        { top: 0, right: 0, width: () => innerWidth, height: () => innerHeight, borderTopLeftRadius: 0, borderTopRightRadius: 0, borderBottomLeftRadius: 0, borderBottomRightRadius: 0, duration: 0.5, ease: "power2.inOut", immediateRender: false }, 0.05)
      .to(img, { scale: 1, x: 0, y: 0, duration: 0.5, ease: "power2.inOut" }, 0.05)
      .to(q("[data-hero-shade]"), { opacity: 1, duration: 0.25 }, 0.36)
      .to(q("[data-hero-next]"), { opacity: 1, duration: 0.1 }, 0.5)
      .fromTo(q("[data-hero-next] h2"), { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.15 }, 0.5)
      .to(split ? split.words : [], { opacity: 1, stagger: 0.008, duration: 0.1, ease: "none" }, 0.55)
      .to({}, { duration: 0.15 });
    return () => { box.removeEventListener("pointermove", move); split?.revert(); };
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
  /** Home opening: the headline's letters sharpen into place, then everything settles back as the page scrolls on. */
  hero(el) {
    const q = gsap.utils.selector(el);
    const split = SplitText.create(q("[data-hero-title]")[0] as HTMLElement, { type: "words,chars", mask: "words" });
    gsap.timeline({ defaults: { ease: "expo.out" } })
      .from(split.chars, { yPercent: 110, opacity: 0, filter: "blur(10px)", duration: 1.4, stagger: 0.016 }, 0.2)
      .from(q("[data-hero-in]"), { y: 30, opacity: 0, duration: 1.1, stagger: 0.12 }, 0.5);
    return () => split.revert();
  },

  /** Services: the steps rise in turn while the line joining them draws across. */
  steps(el) {
    gsap.fromTo(el.querySelector("[data-step-line]"), { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none", scrollTrigger: passing(el, "top 75%", "center 45%") });
    gsap.from(find(el, "[data-step]"), { y: 70, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out", clearProps: "transform", scrollTrigger: { trigger: el, start: "top 80%" } });
  },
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
  /** The photo comes forward while the two lines of the title part. */
  zoom(el) {
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: passing(el, "top top", "bottom top") });
    tl.to(el.querySelector("img"), { scale: 1.35 }, 0);
    find(el, "[data-part]").forEach((x, i) => tl.to(x, { x: i % 2 ? "22vw" : "-22vw", opacity: 0 }, 0));
  },
  /** A photo unfolds from a line down its middle. */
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
  /** Home storefront: while it scrolls in, the card opens out to the edges and the photo settles inside it. */
  store(el) {
    const photo = el.querySelector("[data-store-photo]"), lines = find(el, "[data-store-line]");
    const tl = gsap.timeline({ defaults: { ease: "none" }, scrollTrigger: passing(el, "top bottom", "top 20%") });
    tl.fromTo(el, { clipPath: "inset(0% 10% 0% 10% round 40px)" }, { clipPath: "inset(0% 0% 0% 0% round 40px)" }, 0)
      .fromTo(photo, { scale: 1.3, yPercent: -6 }, { scale: 1, yPercent: 0 }, 0)
      .fromTo(lines, { yPercent: 110 }, { yPercent: 0, stagger: 0.08, duration: 0.5 }, 0.4);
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
