"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/**
 * A few slots, each turning over to its next logo in turn, so the whole list passes through.
 * The full list is also written out for screen readers, since only some logos show at once.
 */
export function LogoSwap({ logos }: { logos: [string, string][] }) {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setTick((n) => n + 1), 2600);
    return () => clearInterval(t);
  }, []);

  const grid = (slots: number, className: string) => {
    const rows = Math.ceil(logos.length / slots);
    return (
      <div aria-hidden className={`grid overflow-hidden rounded-[28px] border-t border-l border-line bg-white/60 ${className}`} style={{ gridTemplateColumns: `repeat(${slots}, minmax(0, 1fr))` }}>
        {Array.from({ length: slots }, (_, s) => {
          const at = (tick + s) % rows;
          return (
            <div key={s} className="relative h-[110px] overflow-hidden border-r border-b border-line sm:h-[160px]">
              {Array.from({ length: rows }, (_, r) => {
                const logo = logos[s + r * slots];
                if (!logo) return null;
                const on = r === at;
                return (
                  <span key={logo[0]} style={{ transitionDelay: `${s * 120}ms` }} className={`absolute inset-0 flex items-center justify-center px-4 transition-[opacity,translate,filter] duration-700 ease-out-soft ${on ? "translate-y-0 opacity-100 blur-0" : r < at ? "-translate-y-8 opacity-0 blur-sm" : "translate-y-8 opacity-0 blur-sm"}`}>
                    <Image src={`/images/insurance/${logo[0]}.jpg`} alt="" width={314} height={116} className="w-full max-w-[190px]" />
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <>
      <ul className="sr-only">{logos.map(([img, name]) => <li key={img}>{name}</li>)}</ul>
      {grid(5, "max-lg:hidden")}
      {grid(3, "lg:hidden")}
    </>
  );
}
