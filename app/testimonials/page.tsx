import type { Metadata } from "next";
import Image from "next/image";
import { PageMotion } from "@/components/page-motion";
import { Arrow, MaybeLink, Stars } from "@/components/ui";
import { links, mapHref } from "@/lib/site";

export const metadata: Metadata = { title: "Testimonials" };

const reviews = [
  { author: "Steven", text: "If you want personalized friendly service, this is the place! I wouldn't trust my health to anyone else. They have great cards at 50% off, wonderful gifts and you can get all your shots here as well." },
  { author: "Marcia", text: "Always friendly, courteous and informative. I would recommend their services to everyone...Texas Road Pharmacy employees all go above and beyond to assist everyone." },
  { author: "Mari-Celeste", text: "Very professional staff. Better one-on-one service than any other pharmacy I've been to. A wide selection of medical and gift items. Prices are reasonable and comparative..." },
];

export default function Testimonials() {
  return (
    <PageMotion>
      <header className="pad grid items-end gap-12 pt-36 pb-20 lg:grid-cols-[1.2fr_1fr] lg:gap-20 lg:pt-44 lg:pb-28">
        <div>
          <h1 className="t1 unveil">Testimonials</h1>
          <p className="lead rise mt-8 max-w-[34em] text-slate [animation-delay:.4s]">Our pharmacy is loved by the community! See what others are saying about their pharmacy experience, then leave us your own review!</p>
        </div>
        <div className="unveil relative aspect-[4/3] overflow-hidden [animation-delay:.2s]"><Image src="/pics/couple.jpg" alt="A smiling older couple" width={2000} height={1125} preload sizes="(min-width: 64rem) 45vw, 100vw" className="cover settle object-[50%_25%]" /></div>
      </header>

      {reviews.map((r, i) => (
        <section key={r.author} className={`pad py-24 lg:py-36 ${i === 1 ? "on-dark bg-deep text-white" : i === 2 ? "bg-mist" : "border-t border-line"}`}>
          <figure className={`grid gap-10 lg:gap-20 ${i % 2 ? "lg:grid-cols-[1fr_220px]" : "lg:grid-cols-[220px_1fr]"}`}>
            <figcaption className={`flex items-center gap-4 lg:flex-col lg:items-start ${i % 2 ? "lg:order-2" : ""}`}>
              <span aria-hidden className="font-display font-semibold text-[clamp(4rem,8vw,8rem)] leading-[0.8] text-gold">“</span>
              <span><span className="block text-[20px] font-semibold">{r.author}</span><span className="opacity-75">Google review</span>{i < 2 && <Stars className="mt-3 block h-5" />}</span>
            </figcaption>
            <blockquote data-fx="read" className="font-display font-medium tracking-[-0.03em] text-[clamp(1.6rem,3vw,3.3rem)] leading-[1.22]">{r.text}</blockquote>
          </figure>
        </section>
      ))}

      <section className="grid lg:grid-cols-2">
        <MaybeLink href={links.googleReview || mapHref} className="on-dark group flex min-h-[50svh] flex-col justify-between bg-gold p-[clamp(28px,5vw,88px)] text-deep">
          <span className="t2 max-w-[9em]">Leave us a review on Google</span>
          <span className="flex size-20 items-center justify-center self-end border border-deep transition-colors group-hover:bg-deep group-hover:text-white"><Arrow className="size-6!" /></span>
        </MaybeLink>
        <MaybeLink href={links.facebookReview} className="flex min-h-[50svh] flex-col justify-between bg-white p-[clamp(28px,5vw,88px)]">
          <span className="t2 max-w-[9em]">Leave us a review on Facebook</span>
        </MaybeLink>
      </section>
    </PageMotion>
  );
}
