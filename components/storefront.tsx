"use client";

import Image from "next/image";
import { useRef } from "react";
import { StoreStatus } from "./hours";
import { Button } from "./ui";
import { mapHref, site } from "@/lib/site";

/**
 * Our storefront, always in full color. Its scroll motion (the card opening to the edges, the photo settling,
 * the words rising) is the "store" scene in page-motion. On wide screens the photo leans toward the pointer.
 */
export function Storefront() {
  const scene = useRef<HTMLDivElement>(null);

  const lean = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const b = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
    scene.current?.style.setProperty("transform", `translate(${x * -22}px, ${y * -14}px) scale(1.05)`);
  };
  const rest = () => scene.current?.style.removeProperty("transform");

  const line = "block overflow-hidden pb-[0.12em]";
  return (
    <figure data-fx="store" className="group on-dark relative mb-3 overflow-hidden rounded-[32px] bg-deep text-white lg:mb-5 lg:rounded-[40px]">
      <div onPointerMove={lean} onPointerLeave={rest} className="relative aspect-[16/10] overflow-hidden sm:aspect-[2.31]">
        <div ref={scene} className="absolute inset-0 transition-transform duration-[900ms] ease-out-soft">
          <div data-store-photo className="absolute inset-0">
            <Image
              src="/pics/our-store.jpg"
              alt="The front of Texas Road Pharmacy on Englishtown Rd, with its red sign above the windows"
              width={2284}
              height={988}
              sizes="(min-width: 64rem) 96vw, 100vw"
              className="cover object-[30%_50%]"
            />
          </div>
        </div>
        <span aria-hidden className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,rgb(23_24_27/0.75),rgb(23_24_27/0)_45%)] max-sm:hidden" />
        <span className="absolute top-3 left-3 flex items-center gap-2 rounded-full bg-deep/70 px-3 py-1.5 text-[12px] backdrop-blur-md sm:top-7 sm:left-7 sm:px-4 sm:py-2 sm:text-[14px] [&_p]:m-0">
          <StoreStatus compact />
        </span>
      </div>

      <figcaption className="relative flex flex-wrap items-end justify-between gap-6 p-6 sm:absolute sm:inset-x-0 sm:bottom-0 sm:p-10 lg:p-12">
        <span className="block">
          <span className={line}><span data-store-line className="block text-[13px] font-semibold tracking-[0.2em] text-gold uppercase">Our Pharmacy</span></span>
          <span className={`mt-2 ${line}`}><span data-store-line className="block font-display text-[clamp(1.8rem,3.6vw,3.6rem)] leading-[1.05] font-semibold tracking-[-0.04em]">Look for the <em className="accent">red sign</em></span></span>
        </span>
        <span className="block">
          <span data-store-line className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <span className="text-[15px] leading-snug text-white/85 lg:text-[17px]">{site.street}<br />{site.city}</span>
            <Button href={mapHref} kind="gold">Get Directions</Button>
          </span>
        </span>
      </figcaption>
    </figure>
  );
}
