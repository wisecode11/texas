"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

/** On the first page of a visit: the logo on a navy curtain, which then lifts. Not shown again in the same visit. */
export function Intro() {
  const [state, setState] = useState<"show" | "lift" | "gone">("show");

  useEffect(() => {
    const seen = sessionStorage.getItem("intro");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    sessionStorage.setItem("intro", "1");
    if (seen || still) { const t = setTimeout(() => setState("gone")); return () => clearTimeout(t); }
    const a = setTimeout(() => setState("lift"), 1300);
    const b = setTimeout(() => setState("gone"), 2300);
    return () => { clearTimeout(a); clearTimeout(b); };
  }, []);

  if (state === "gone") return null;
  return (
    <div aria-hidden className={`fixed inset-0 z-100 flex items-center justify-center bg-deep transition-[clip-path] duration-[1000ms] ease-swift ${state === "lift" ? "[clip-path:inset(0_0_100%_0)]" : "[clip-path:inset(0)]"}`}>
      <div className="flex flex-col items-center">
        <Image src="/logo-white.png" alt="" width={423} height={235} preload className="h-auto w-[min(240px,52vw)] animate-[rise_.9s_var(--ease-out-soft)_both]" />
        <span className="mt-8 h-px w-[min(240px,52vw)] bg-white/20"><span className="block h-full origin-left animate-[grow_1.1s_.15s_var(--ease-swift)_both] bg-gold" /></span>
      </div>
    </div>
  );
}
