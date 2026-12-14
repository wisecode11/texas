"use client";

import Image from "next/image";
import { useState } from "react";
import type { Post } from "@/lib/posts";

/** Posts without a year in their date are the latest ones, as the old blog listed them. */
const yearOf = (p: Post) => p.date.match(/\d{4}/)?.[0] ?? "Latest";

/** Every post as a card, narrowed by a search box and by year. Changing either deals the cards in again. */
export function BlogGrid({ posts }: { posts: Post[] }) {
  const tabs = ["All", ...Array.from(new Set(posts.map(yearOf)))];
  const [tab, setTab] = useState("All");
  const [q, setQ] = useState("");
  const words = q.trim().toLowerCase();
  const shown = posts.filter((p) => (tab === "All" || yearOf(p) === tab) && (!words || `${p.title} ${p.excerpt}`.toLowerCase().includes(words)));

  return (
    <>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label="Posts by year" className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button key={t} type="button" role="tab" aria-selected={t === tab} onClick={() => setTab(t)} className={`cursor-pointer rounded-full border px-5 py-2.5 text-[15px] font-semibold transition-colors duration-300 ${t === tab ? "border-deep bg-deep text-white" : "border-line bg-white hover:border-deep"}`}>
              {t}<span className={`ml-2 tabular-nums ${t === tab ? "text-gold" : "text-slate"}`}>{t === "All" ? posts.length : posts.filter((p) => yearOf(p) === t).length}</span>
            </button>
          ))}
        </div>
        <label className="relative block lg:w-[360px]">
          <span className="sr-only">Search posts</span>
          <svg viewBox="0 0 24 24" aria-hidden className="pointer-events-none absolute top-1/2 left-5 size-5 -translate-y-1/2 text-slate"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="m20 20-4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search posts" className="h-12 w-full rounded-full border border-line bg-white pr-5 pl-13 text-[15px] transition-[border-color,box-shadow] outline-none placeholder:text-slate focus:border-deep focus:shadow-[0_0_0_4px_rgb(226_168_58/0.25)]" />
        </label>
      </div>

      <p role="status" className="sr-only">{shown.length} posts</p>
      {shown.length === 0 && <p className="mt-16 text-center text-[18px] text-slate">No posts match “{q}”.</p>}

      <ul key={`${tab}-${words}`} className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
        {shown.map((p, i) => (
          <li key={p.img} className="animate-[rise_.8s_var(--ease-out-soft)_both]" style={{ animationDelay: `${Math.min(i, 9) * 60}ms` }}>
            <article className="group flex h-full flex-col rounded-[28px] border border-line bg-white p-3 transition-[translate,box-shadow,border-color] duration-500 ease-out-soft hover:-translate-y-1.5 hover:border-transparent hover:shadow-[0_30px_60px_-30px_rgb(23_24_27/0.35)]">
              <div className="relative aspect-[496/369] overflow-hidden rounded-[20px] bg-mist">
                <Image src={`/images/blog/${p.img}.jpg`} alt="" width={496} height={369} sizes="(min-width: 64rem) 30vw, (min-width: 40rem) 45vw, 100vw" className="cover transition-transform duration-[1200ms] ease-out-soft group-hover:scale-[1.06]" />
              </div>
              <div className="flex flex-1 flex-col px-3 pt-5 pb-3">
                <p className="flex items-center gap-2 text-[13px] font-semibold tracking-[0.08em] text-slate uppercase"><span className="size-1.5 rounded-full bg-gold" />{p.date}</p>
                <h3 className="mt-3 text-[1.25rem] leading-[1.25] tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-3 line-clamp-3 text-[15px] leading-[1.6] text-slate">{p.excerpt}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </>
  );
}
