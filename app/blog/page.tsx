import type { Metadata } from "next";
import Image from "next/image";
import { BlogGrid } from "@/components/blog-grid";
import { PageMotion } from "@/components/page-motion";
import { posts } from "@/lib/posts";

export const metadata: Metadata = { title: "Blog" };

const [latest, second, third, ...rest] = posts;

/**
 * A post in the featured block. The blog photos carry their own printed titles, so the words sit beside
 * the photo rather than over it: under it in the large card, to its right in the small ones.
 */
function Feature({ p, big, delay }: { p: (typeof posts)[number]; big?: boolean; delay: number }) {
  return (
    <article className={`on-dark group flex overflow-hidden rounded-[28px] bg-deep text-white ${big ? "flex-col lg:row-span-2" : "flex-col sm:flex-row"}`}>
      <div className={`relative shrink-0 overflow-hidden ${big ? "aspect-[496/369] lg:aspect-auto lg:min-h-0 lg:flex-1" : "aspect-[496/369] sm:aspect-auto sm:w-[46%]"}`}>
        <div className="absolute inset-0 animate-[unveil_1.3s_var(--ease-swift)_both]" style={{ animationDelay: `${delay}s` }}>
          <Image src={`/images/blog/${p.img}.jpg`} alt="" width={496} height={369} preload={big} sizes={big ? "(min-width: 64rem) 60vw, 100vw" : "(min-width: 64rem) 18vw, 100vw"} className="cover transition-transform duration-[1400ms] ease-out-soft group-hover:scale-[1.05]" />
        </div>
        {big && <span className="absolute top-5 left-5 rounded-full bg-gold px-4 py-1.5 text-[12px] font-semibold tracking-[0.12em] text-deep uppercase">Latest post</span>}
      </div>
      <div className={`flex flex-col justify-center ${big ? "p-7 lg:px-10 lg:py-8" : "p-6 lg:p-7"}`}>
        <p className="text-[13px] font-semibold tracking-[0.1em] text-gold uppercase">{p.date}</p>
        <h2 className={`mt-3 leading-[1.12] tracking-[-0.03em] ${big ? "text-[clamp(1.6rem,2.4vw,2.4rem)]" : "text-[1.2rem]"}`}>{p.title}</h2>
        {big && <p className="mt-3 line-clamp-2 max-w-[60ch] text-white/75">{p.excerpt}</p>}
      </div>
    </article>
  );
}

export default function Blog() {
  return (
    <PageMotion>
      <header className="pad pt-36 text-center lg:pt-44">
        <span className="rise inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-1.5 text-[14px] font-semibold"><span className="size-2 rounded-full bg-gold" />Texas Road Pharmacy Posts</span>
        <h1 className="rise mt-6 font-display text-[clamp(4rem,10vw,9.5rem)] leading-[1] font-semibold tracking-[-0.05em] [animation-delay:.12s]">Blog</h1>
      </header>

      {/* The newest three: one large, two beside it */}
      <section className="px-3 pt-10 lg:px-5 lg:pt-14">
        <div className="grid gap-3 lg:h-[min(80svh,740px)] lg:grid-cols-[1.45fr_1fr] lg:grid-rows-2 lg:gap-4">
          <Feature p={latest} big delay={0.2} />
          <Feature p={second} delay={0.35} />
          <Feature p={third} delay={0.5} />
        </div>
      </section>

      <section className="pad py-24 lg:py-32">
        <h2 data-lines className="t2 mb-10 lg:mb-12">All <em className="accent">Posts</em></h2>
        <BlogGrid posts={rest} />
      </section>
    </PageMotion>
  );
}
