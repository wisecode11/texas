"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Arrow } from "./ui";

export type Panel = { title: string; img: string; focus?: string; href: string; text?: React.ReactNode };

/**
 * A row of tall photo cards: one stands open, the rest are narrow with their names on end.
 * Pointer, focus or a tap opens a card; left alone, the row moves on by itself every few seconds.
 * On narrow screens the cards stack, the open one taller.
 */
export function Panels({ items, tall = "min(76svh,760px)" }: { items: Panel[]; tall?: string }) {
  const [open, setOpen] = useState(0);
  const [held, setHeld] = useState(false);
  const row = useRef<HTMLUListElement>(null);
  const dot = useRef<HTMLSpanElement>(null);
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);
  const aim = useRef({ x: 0, y: 0, cx: 0, cy: 0, raf: 0 });

  // Opens a card only once the pointer settles on it, so sweeping across the row does not flick through them all
  const hover = (i: number) => { clearTimeout(wait.current); wait.current = setTimeout(() => setOpen(i), 140); };
  useEffect(() => () => { clearTimeout(wait.current); cancelAnimationFrame(aim.current.raf); }, []);

  // Moves on by itself while on screen and untouched
  useEffect(() => {
    if (held || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(row.current!);
    const t = setInterval(() => seen && setOpen((n) => (n + 1) % items.length), 4800);
    return () => { clearInterval(t); io.disconnect(); };
  }, [held, items.length]);

  // The "Open" bubble eases after the pointer over the photos
  const follow = (e: React.PointerEvent) => {
    const b = row.current?.getBoundingClientRect(), a = aim.current;
    if (!b || e.pointerType !== "mouse") return;
    a.x = e.clientX - b.left;
    a.y = e.clientY - b.top;
    if (a.raf) return;
    const step = () => {
      a.cx += (a.x - a.cx) * 0.16;
      a.cy += (a.y - a.cy) * 0.16;
      if (dot.current) dot.current.style.transform = `translate(${a.cx}px, ${a.cy}px)`;
      a.raf = Math.abs(a.x - a.cx) + Math.abs(a.y - a.cy) > 0.3 ? requestAnimationFrame(step) : 0;
    };
    a.raf = requestAnimationFrame(step);
  };

  return (
    <ul
      ref={row}
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => { clearTimeout(wait.current); setHeld(false); dot.current?.removeAttribute("data-on"); }}
      onPointerMove={follow}
      onFocus={() => setHeld(true)}
      style={{ "--tall": tall } as React.CSSProperties}
      className="relative flex flex-col gap-3 lg:h-(--tall) lg:flex-row lg:gap-3.5"
    >
      {items.map((p, i) => {
        const on = i === open;
        return (
          <li
            key={p.title}
            onPointerEnter={(e) => e.pointerType === "mouse" && hover(i)}
            className={`panel group/p relative overflow-hidden rounded-[26px] bg-deep text-white transition-[flex-grow,height] duration-[1100ms] ease-[cubic-bezier(0.76,0,0.24,1)] max-lg:h-[92px] max-lg:data-[on=true]:h-[min(72svh,560px)] lg:min-w-[clamp(64px,6.2vw,118px)] lg:flex-1 lg:basis-0 lg:data-[on=true]:grow-[7]`}
            data-on={on}
          >
            <Link
              href={p.href}
              onFocus={() => setOpen(i)}
              onClick={(e) => { if (!on) { e.preventDefault(); setOpen(i); } }}
              onPointerEnter={() => on && dot.current?.setAttribute("data-on", "")}
              onPointerLeave={() => dot.current?.removeAttribute("data-on")}
              aria-current={on || undefined}
              className="absolute inset-0 block cursor-pointer -outline-offset-4"
            >
              {/* The photo keeps its full open size and the card is a window onto it, so nothing stretches while the row moves */}
              <span className="absolute inset-y-0 left-1/2 w-full -translate-x-1/2 lg:w-[max(100%,64vw)]">
                <Image src={p.img} alt="" width={2000} height={1333} sizes="(min-width: 64rem) 64vw, 100vw" className={`cover transition-[scale,filter] duration-[1600ms] ease-out-soft ${on ? "scale-100" : "scale-[1.06] saturate-[.55]"} ${p.focus ?? ""}`} />
              </span>
              <span className={`absolute inset-0 transition-[background-color,opacity] duration-1000 ${on ? "bg-[linear-gradient(0deg,rgb(23_24_27/0.9),rgb(23_24_27/0.15)_55%,rgb(23_24_27/0.25))]" : "bg-[rgb(23_24_27/0.55)]"}`} />
              <span className="absolute top-5 left-6 text-[14px] font-semibold tabular-nums lg:top-7 lg:left-7">{String(i + 1).padStart(2, "0")}</span>

              {/* Closed: the name on end */}
              <span aria-hidden className={`absolute bottom-7 left-1/2 hidden origin-center -translate-x-1/2 [writing-mode:vertical-rl] rotate-180 font-display text-[clamp(1.2rem,1.5vw,1.6rem)] font-semibold tracking-[-0.02em] whitespace-nowrap transition-opacity lg:block ${on ? "opacity-0 duration-200" : "opacity-100 delay-500 duration-500"}`}>{p.title}</span>
              <span aria-hidden className={`absolute top-1/2 left-16 -translate-y-1/2 font-display text-[1.3rem] font-semibold transition-opacity duration-500 lg:hidden ${on ? "opacity-0" : ""}`}>{p.title}</span>

              {/* Open: the name and the text */}
              <span className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-6 transition-[opacity,translate] lg:p-9 ease-out-soft ${on ? "translate-y-0 opacity-100 delay-[450ms] duration-[900ms]" : "pointer-events-none translate-y-4 opacity-0 duration-200"}`}>
                <span className="max-w-[40em]">
                  <span className="block font-display text-[clamp(1.9rem,3.6vw,3.8rem)] leading-[1.02] font-semibold tracking-[-0.04em] lg:whitespace-nowrap">{p.title}</span>
                  {p.text && <span className="mt-4 block max-w-[46em] text-[15px] leading-[1.6] text-white/85 lg:text-[16px]">{p.text}</span>}
                </span>
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-gold text-deep transition-transform duration-500 group-hover/p:rotate-[-45deg] lg:size-14"><Arrow /></span>
              </span>
              <span className="sr-only">{p.title}</span>
            </Link>
          </li>
        );
      })}
      <span ref={dot} aria-hidden className="cursor-dot pointer-events-none absolute top-0 left-0 z-10 max-lg:hidden">
        <span className="flex size-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold font-semibold text-deep">Open</span>
      </span>
    </ul>
  );
}
