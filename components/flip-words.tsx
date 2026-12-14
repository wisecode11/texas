"use client";

import { useEffect, useState } from "react";

/** One word at a time: each rolls up out of view as the next rolls in from below. The full list is there for screen readers. */
export function FlipWords({ words, every = 2400, className = "" }: { words: string[]; every?: number; className?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), every);
    return () => clearInterval(t);
  }, [every, words.length]);
  return (
    <span className={`relative inline-grid overflow-hidden align-bottom ${className}`}>
      <span className="sr-only">{words.join(", ")}</span>
      {words.map((w, n) => (
        <span key={w} aria-hidden className={`col-start-1 row-start-1 whitespace-nowrap transition-[translate,opacity,filter] duration-700 ease-out-soft ${n === i ? "translate-y-0 opacity-100 blur-0" : n === (i - 1 + words.length) % words.length ? "-translate-y-full opacity-0 blur-sm" : "translate-y-full opacity-0 blur-sm"}`}>{w}</span>
      ))}
    </span>
  );
}
