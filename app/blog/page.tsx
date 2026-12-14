import type { Metadata } from "next";
import Image from "next/image";
import { PageMotion } from "@/components/page-motion";
import { posts } from "@/lib/posts";

export const metadata: Metadata = { title: "Blog" };

export default function Blog() {
  return (
    <PageMotion>
      <header className="overflow-clip pt-36 pb-16 lg:pt-44 lg:pb-24">
        <div className="pad flex flex-wrap items-end justify-between gap-6">
          <h1 className="font-display font-semibold text-[clamp(4.5rem,14vw,15rem)] leading-[0.85] tracking-[-0.045em] unveil">Blog</h1>
          <p className="rise text-[clamp(1.1rem,1.5vw,1.5rem)] text-slate [animation-delay:.4s]">Texas Road Pharmacy Posts</p>
        </div>
        <p aria-hidden data-fx="drift" className="mt-10 font-display font-semibold text-[clamp(3rem,9vw,10rem)] leading-none whitespace-nowrap text-navy/8">Health · Community · Care · Health · Community · Care</p>
      </header>

      {/* One post per row, photo and words entering from opposite sides */}
      <ol data-fx="rows" className="border-t border-line">
        {posts.map((p, i) => (
          <li key={p.img} className="overflow-clip border-b border-line">
            <article className={`pad grid items-center gap-8 py-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20 lg:py-20 ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div data-photo className="group relative aspect-[496/369] overflow-hidden"><Image src={`/images/blog/${p.img}.jpg`} alt="" width={496} height={369} loading={i < 2 ? "eager" : "lazy"} sizes="(min-width: 64rem) 42vw, 100vw" className="cover transition-transform duration-1000 ease-out-soft group-hover:scale-105" /></div>
              <div data-words>
                <p className="flex items-center gap-4 font-semibold text-blue"><span className="font-display text-[2.4rem] leading-none text-gold tabular-nums">{String(i + 1).padStart(2, "0")}</span>{p.date}</p>
                <h2 className="t2 mt-5">{p.title}</h2>
                <p className="lead mt-6 max-w-[38em] text-slate">{p.excerpt}</p>
              </div>
            </article>
          </li>
        ))}
      </ol>
      <div className="h-24" />
    </PageMotion>
  );
}
