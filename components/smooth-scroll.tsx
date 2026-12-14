"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** Smooth scrolling, a fresh page always opening at its top, and a button back up once you are well down a page. */
export function SmoothScroll() {
  const path = usePathname();
  const lenis = useRef<Lenis | null>(null);
  const [down, setDown] = useState(false);

  useEffect(() => {
    const onScroll = () => setDown(scrollY > innerHeight * 0.8);
    addEventListener("scroll", onScroll, { passive: true });
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => removeEventListener("scroll", onScroll);
    gsap.registerPlugin(ScrollTrigger);
    const l = new Lenis({ lerp: 0.11 });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    return () => {
      removeEventListener("scroll", onScroll);
      gsap.ticker.remove(tick);
      l.destroy();
      lenis.current = null;
    };
  }, []);

  // A new page starts at the top, unless the link points at a place on it
  useEffect(() => {
    if (location.hash) return;
    lenis.current?.scrollTo(0, { immediate: true, force: true });
    scrollTo({ top: 0, behavior: "instant" });
    ScrollTrigger.refresh();
  }, [path]);

  const up = () => {
    if (lenis.current) lenis.current.scrollTo(0, { duration: 1.4 });
    else scrollTo({ top: 0 });
    document.querySelector<HTMLElement>("#main")?.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={up}
      aria-label="Back to top"
      tabIndex={down ? 0 : -1}
      className={`group fixed right-5 bottom-5 z-40 flex size-11 cursor-pointer items-center justify-center rounded-full bg-gold text-deep shadow-[0_18px_40px_-14px_rgb(23_24_27/0.55)] transition-[opacity,translate,background-color] duration-500 ease-out-soft hover:bg-deep hover:text-white lg:right-8 lg:bottom-8 lg:size-12 ${down ? "" : "pointer-events-none translate-y-6 opacity-0"}`}
    >
      <svg viewBox="0 0 24 24" aria-hidden className="size-5 transition-transform duration-500 ease-out-soft group-hover:-translate-y-0.5"><path d="M12 20V5m-6 6 6-6 6 6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" /></svg>
    </button>
  );
}
