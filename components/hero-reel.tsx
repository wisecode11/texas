"use client";

import { useEffect, useRef, useState } from "react";

type Clip = { src: string; from: number };

/**
 * Real footage from inside a pharmacy behind the hero, cross-fading between clips every few seconds,
 * with a progress bar per clip and a pause button (moving pictures must be stoppable).
 * Without motion it shows the still poster only.
 */
export function HeroReel({ clips, poster, every = 9000 }: { clips: Clip[]; poster: string; every?: number }) {
  const vids = useRef<(HTMLVideoElement | null)[]>([]);
  const [at, setAt] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);
  const [tick, setTick] = useState(0); // restarts the bar animation

  useEffect(() => {
    const t = setTimeout(() => setStill(matchMedia("(prefers-reduced-motion: reduce)").matches));
    return () => clearTimeout(t);
  }, []);

  // Play the current clip from its starting point; keep the others stopped
  useEffect(() => {
    if (still) return;
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === at) {
        if (v.readyState > 0) v.currentTime = clips[i].from;
        else v.addEventListener("loadedmetadata", () => { v.currentTime = clips[i].from; }, { once: true });
        if (!paused) v.play().catch(() => {});
      } else setTimeout(() => v.pause(), 1200);
    });
  }, [at, still, clips, paused]);

  useEffect(() => {
    if (still || paused) return;
    const t = setTimeout(() => { setAt((n) => (n + 1) % clips.length); setTick((n) => n + 1); }, every);
    return () => clearTimeout(t);
  }, [at, tick, paused, still, every, clips.length]);

  const toggle = () => {
    const v = vids.current[at];
    if (paused) { v?.play().catch(() => {}); setTick((n) => n + 1); } else v?.pause();
    setPaused(!paused);
  };

  return (
    <>
      <div aria-hidden className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element -- the poster sits under the videos until they play */}
        <img src={poster} alt="" className="cover" />
        {!still && clips.map((c, i) => (
          <video
            key={c.src}
            ref={(el) => { vids.current[i] = el; }}
            src={c.src}
            muted
            playsInline
            loop
            preload={i === 0 ? "auto" : "metadata"}
            className={`cover transition-opacity duration-[1400ms] ease-out ${i === at ? "opacity-100" : "opacity-0"}`}
          />
        ))}
      </div>
      {!still && (
        <div data-reel-ui className="absolute right-[clamp(20px,5vw,88px)] bottom-8 z-3 flex items-center gap-4 max-lg:right-5 max-lg:bottom-5 lg:bottom-12">
          <div aria-hidden className="flex gap-2">
            {clips.map((c, i) => (
              <span key={c.src} className="block h-1 w-12 overflow-hidden rounded-full bg-white/25">
                {i === at && <span key={tick} className="block h-full origin-left bg-gold" style={{ animation: `grow ${every}ms linear both`, animationPlayState: paused ? "paused" : "running" }} />}
                {i < at && <span className="block h-full bg-white/70" />}
              </span>
            ))}
          </div>
          <button type="button" onClick={toggle} aria-label={paused ? "Play the video" : "Pause the video"} className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-white/40 text-white backdrop-blur transition-colors hover:bg-white hover:text-deep">
            <svg viewBox="0 0 24 24" aria-hidden className="size-4" fill="currentColor">{paused ? <path d="M7 4.5v15l13-7.5z" /> : <path d="M7 4h3.5v16H7zM13.5 4H17v16h-3.5z" />}</svg>
          </button>
        </div>
      )}
    </>
  );
}
