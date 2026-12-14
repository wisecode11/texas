"use client";

import { gsap } from "gsap";
import { useEffect, useRef } from "react";

/**
 * Photos that appear along the pointer's path and fall away behind it. When the pointer is still,
 * or on touch screens, a point drifting in a figure of eight leaves the trail instead, so the hero is never still.
 * The images are decoration only; with reduced motion, three of them simply sit in place.
 */
export function ImageTrail({ images }: { images: string[] }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current!;
    const pics = [...el.querySelectorAll<HTMLElement>("[data-trail]")];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      [[0.16, 0.3, -6], [0.82, 0.28, 5], [0.74, 0.74, -4]].forEach(([x, y, r], i) =>
        gsap.set(pics[i], { left: `${x * 100}%`, top: `${y * 100}%`, xPercent: -50, yPercent: -50, rotation: r, opacity: 1 }));
      return;
    }
    gsap.set(pics, { xPercent: -50, yPercent: -50, opacity: 0 });
    let n = 0, z = 1, last = { x: -999, y: -999 }, moved = 0, raf = 0;
    const gap = () => Math.max(120, innerWidth / 7);

    const spawn = (x: number, y: number, dx: number, dy: number) => {
      const p = pics[n++ % pics.length];
      gsap.killTweensOf(p);
      gsap.timeline()
        .set(p, { left: x, top: y, zIndex: z++, opacity: 1, scale: 0.55, rotation: gsap.utils.random(-9, 9), x: 0, y: 0, filter: "brightness(1.15)" })
        .to(p, { scale: 1, x: dx * 0.3, y: dy * 0.3, filter: "brightness(1)", duration: 0.5, ease: "expo.out" })
        .to(p, { y: "+=60", scale: 0.7, opacity: 0, rotation: `+=${gsap.utils.random(-10, 10)}`, duration: 0.7, ease: "power2.in" }, 0.4);
    };
    const at = (x: number, y: number) => {
      const dx = x - last.x, dy = y - last.y;
      if (Math.hypot(dx, dy) < gap()) return;
      spawn(x, y, last.x < -900 ? 0 : dx, last.x < -900 ? 0 : dy);
      last = { x, y };
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const b = el.getBoundingClientRect();
      moved = performance.now();
      at(e.clientX - b.left, e.clientY - b.top);
    };
    // While the pointer rests, a point circles slowly round the edge of the hero, clear of the headline; only while the hero is on screen
    let seen = true;
    const io = new IntersectionObserver(([e]) => { seen = e.intersectionRatio > 0.6; }, { threshold: [0, 0.6, 1] });
    io.observe(el);
    const t0 = performance.now();
    const drift = (now: number) => {
      raf = requestAnimationFrame(drift);
      if (!seen || now - moved < 1800) return;
      const t = (now - t0) / 1000 * 0.32, W = el.clientWidth, H = el.clientHeight;
      at(W * (0.5 + Math.cos(t) * 0.42), H * (0.52 + Math.sin(t) * 0.36));
    };
    raf = requestAnimationFrame(drift);
    const host = el.parentElement!;
    host.addEventListener("pointermove", move);
    return () => { io.disconnect(); cancelAnimationFrame(raf); host.removeEventListener("pointermove", move); gsap.killTweensOf(pics); };
  }, []);

  return (
    <div ref={box} aria-hidden className="pointer-events-none absolute inset-0 isolate z-0 overflow-hidden">
      {images.map((src, i) => (
        <div key={i} data-trail className="absolute top-0 left-0 aspect-[4/5] w-[clamp(104px,10.5vw,168px)] overflow-hidden rounded-[18px] opacity-0 shadow-[0_30px_60px_-25px_rgb(23_24_27/0.55)]">
          {/* eslint-disable-next-line @next/next/no-img-element -- many small, quickly reused trail images */}
          <img src={src} alt="" loading="eager" className="cover" />
        </div>
      ))}
    </div>
  );
}
