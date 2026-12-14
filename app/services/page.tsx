import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LogoSwap } from "@/components/logo-swap";
import { PageMotion } from "@/components/page-motion";
import { Arrow, Button, Stars } from "@/components/ui";
import { insurers } from "@/lib/insurers";
import { links, site, telHref } from "@/lib/site";

export const metadata: Metadata = { title: "Services" };

const services = [
  {
    id: "delivery", title: "Free Medication Delivery", alt: "A woman at her front door receiving a paper bag from a courier", focus: "object-[50%_30%]",
    body: <>
      <p>Bad weather? Under the weather? Relax at home, your medications are on their way to you. Our free delivery service brings the store to your door. That means you never have to wait in a pharmacy line again, or drive across town. This free service helps make your life easier and healthier by keeping you on track with your medication regimen.</p>
      <p className="mt-4">This service is available throughout Old Bridge and the surrounding communities.</p>
    </>,
  },
  {
    id: "vaccine", title: "Immunizations", alt: "A woman with a bandage on her arm after a vaccine", focus: "object-[50%_25%]",
    body: <>
      <p>Getting vaccinated against preventable diseases is the best way to protect our community, especially because some of the most vulnerable often are eligible for many vaccines. Let us help you protect your friends, family, and neighbors by getting vaccinated! We are proud to offer a variety of vaccines, including flu, COVID-19, shingles, and more. Book your next vaccine with our pharmacy today!</p>
      <Button href={links.bookVaccine || telHref} kind="gold" className="mt-8">Book a Vaccine</Button>
    </>,
  },
  {
    id: "mixing", title: "Compounding Services", alt: "Gloved hands holding a mortar and pestle", focus: "object-[50%_50%]",
    body: <>
      <p>Your health concerns are yours – nobody has the exact same concerns as you. Shouldn’t your medications be just as unique? With compounding, we can work with your doctor to customize your medication so it is your perfect fit. We can compound your pet’s meds, too!</p>
      <p className="mt-4 font-semibold">Benefits of compounding include:</p>
      <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-gold">
        <li>When the strength, form, or ingredient you need is not commercially available</li>
        <li>It can be a safer alternative to some commercial products</li>
        <li>If you have an ingredient sensitivity or allergy</li>
        <li>If you are a woman going through menopause or have a hormone imbalance</li>
      </ul>
      <Button href="/compounding" kind="gold" className="mt-7">What is Compounding?</Button>
    </>,
  },
  {
    id: "supplements", title: "Nutritional Supplements", alt: "Amber supplement capsules beside a glass jar", focus: "object-[70%_50%]",
    body: <>
      <p>Even if you are leading a healthy lifestyle and eating right, you may still be lacking essential vitamins and minerals. This is especially true if you are taking maintenance medications for chronic conditions, which can deplete your nutrients and leave you dealing with unpleasant side effects. Luckily, we can help! We stock affordable, quality products to give your body the boost it needs to stay healthy.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href={links.shopSupplements || "/contact"} kind="gold">Shop Supplements</Button>
        <Button href={links.shopFullscript || "/contact"} kind="line" arrow={false}>Shop Fullscript</Button>
      </div>
    </>,
  },
];

const steps = [
  { title: "Transfer Your Prescriptions", text: "Use our transfer page or call us.", go: "Transfer", href: "/transfer" },
  { title: "Refill", text: "Use our refill page or call us.", go: "Refill", href: "/refill" },
  { title: "Free Medication Delivery", text: "Our free delivery service brings the store to your door.", go: "Call Us", href: telHref },
];

const specialties = ["Dermatology", "Dental", "Hormone Replacement", "Pain Management", "Pediatrics", "Veterinary", "Podiatry", "Sports Medicine"];

export default function Services() {
  return (
    <PageMotion>
      {/* On wide screens the whole page runs sideways: an opening panel, then one panel per service */}
      <section data-fx="track" className="on-dark bg-deep text-white">
        <div className="lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:h-svh lg:motion-safe:overflow-clip">
          <div data-track className="lg:motion-safe:flex lg:motion-safe:h-full lg:motion-safe:w-max">
            <div className="pad flex flex-col justify-end pt-36 pb-16 lg:h-svh lg:w-[58vw] lg:pb-[10svh]">
              <h1 className="font-display font-semibold text-[clamp(4rem,12vw,13rem)] leading-[0.9] tracking-[-0.045em] unveil">Services</h1>
              <ol className="rise mt-12 border-t border-white/25 [animation-delay:.4s]">
                {services.map((s, i) => (
                  <li key={s.id} className="border-b border-white/25">
                    <a href={`#${s.id}`} className="group flex items-center gap-6 py-4 text-[clamp(1.1rem,1.5vw,1.4rem)]"><span className="w-8 text-gold tabular-nums">0{i + 1}</span><span className="ruled">{s.title}</span><span className="ml-auto opacity-0 transition-opacity group-hover:opacity-100">→</span></a>
                  </li>
                ))}
              </ol>
            </div>
            {services.map((s, i) => (
              <article key={s.id} id={s.id} data-panel className="grid scroll-mt-20 lg:h-svh lg:w-[min(1500px,100vw)] lg:shrink-0 lg:grid-cols-[1.05fr_1fr]">
                <div className="relative h-[62svh] overflow-hidden lg:h-full"><Image src={`/pics/${s.id}.jpg`} alt={s.alt} width={2000} height={1500} loading={i < 2 ? "eager" : "lazy"} sizes="(min-width: 64rem) 55vw, 100vw" className={`cover scale-[1.2] ${s.focus}`} /></div>
                <div className="flex flex-col justify-center px-[clamp(20px,4.5vw,80px)] py-16 lg:pt-[104px] lg:pb-[5svh]">
                  <p data-item className="font-display font-semibold text-[clamp(4rem,8vw,8rem)] leading-none text-gold lg:text-[min(7vw,10svh)]">0{i + 1}</p>
                  <h2 data-item className="t2 mt-6 lg:mt-[2svh] lg:text-[min(3.6vw,6svh)]">{s.title}</h2>
                  <div data-item className="lead mt-7 max-w-[34em] text-white/85 lg:mt-[3svh] lg:text-[clamp(14px,min(1.2vw,2.3svh),19px)]">{s.body}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Getting started: the three steps from the FAQ, joined by a line that draws as you scroll */}
      <section className="pad py-24 lg:py-36">
        <div className="grid items-end gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <h2 data-lines className="t2">What do I do if I want to start with <em className="accent">your pharmacy?</em></h2>
          <p data-up className="lead text-slate">Call us at <a href={telHref} className="link">{site.phone}</a>, or use the pages below.</p>
        </div>
        <div data-fx="steps" className="relative mt-16 lg:mt-24">
          <svg aria-hidden viewBox="0 0 1000 10" preserveAspectRatio="none" className="absolute top-[34px] left-[6%] h-[10px] w-[88%] max-lg:hidden"><path data-step-line d="M0 5H1000" pathLength={1} strokeDasharray="1" strokeDashoffset="1" fill="none" stroke="var(--color-gold)" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" /></svg>
          <ol className="grid gap-4 lg:grid-cols-3 lg:gap-6">
            {steps.map((s, i) => (
              <li key={s.title} data-step>
                <Link href={s.href} className="group flex h-full flex-col rounded-[28px] border border-line bg-white p-8 transition-[border-color,translate,box-shadow] duration-500 ease-out-soft hover:-translate-y-1.5 hover:border-gold hover:shadow-[0_30px_60px_-30px_rgb(23_24_27/0.35)] lg:p-10">
                  <span className="relative flex size-[68px] items-center justify-center rounded-full bg-deep text-[18px] font-semibold text-gold tabular-nums">0{i + 1}</span>
                  <h3 className="t3 mt-10">{s.title}</h3>
                  <p className="mt-4 text-slate">{s.text}</p>
                  <span className="mt-auto flex items-center gap-2 pt-10 font-semibold">{s.go}<Arrow /></span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Compounding specialties running across in two rows */}
      <section className="on-dark overflow-clip rounded-[32px] bg-deep py-24 text-white mx-3 lg:mx-5 lg:rounded-[40px] lg:py-32">
        <div className="pad flex flex-wrap items-end justify-between gap-8">
          <h2 data-lines className="t2">Compounding <em className="accent">Specialties</em></h2>
          <Button href="/compounding" kind="gold">What is Compounding?</Button>
        </div>
        <div className="mt-14 space-y-3 lg:mt-20">
          {[0, 1].map((row) => (
            <div key={row} aria-hidden={row === 1 || undefined} className={`marquee ${row ? "[animation-direction:reverse]" : ""}`}>
              {[0, 1].map((half) => (
                <ul key={half} aria-hidden={half === 1 || undefined} className="flex shrink-0 items-center">
                  {(row ? [...specialties].reverse() : specialties).map((n) => (
                    <li key={n} className="flex items-center font-display text-[clamp(2.4rem,5.5vw,5.5rem)] leading-[1.15] font-semibold tracking-[-0.04em] whitespace-nowrap">
                      <Link href="/compounding" className={`px-[0.35em] transition-colors duration-300 hover:text-gold ${row ? "text-transparent [-webkit-text-stroke:1.5px_rgb(255_255_255/0.45)] hover:[-webkit-text-stroke-color:var(--color-gold)]" : ""}`}>{n}</Link>
                      <span aria-hidden className="size-3 rounded-full bg-gold" />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* One customer, in their words */}
      <section className="pad py-24 lg:py-36">
        <figure className="mx-auto max-w-[1100px] text-center">
          <Stars className="mx-auto h-6" />
          <blockquote data-fx="read" className="mt-10 font-display text-[clamp(1.7rem,3.4vw,3.4rem)] leading-[1.22] font-semibold tracking-[-0.035em]">“Always friendly, courteous and informative. I would recommend their services to everyone...Texas Road Pharmacy employees all go above and beyond to assist everyone.”</blockquote>
          <figcaption className="mt-10 flex items-center justify-center gap-3"><span aria-hidden className="flex size-11 items-center justify-center rounded-full bg-gold font-semibold text-deep">M</span><span className="text-left"><span className="block font-semibold">Marcia</span><span className="text-[14px] text-slate">Google review</span></span></figcaption>
          <div className="mt-10"><Button href="/testimonials" kind="line">See Testimonials</Button></div>
        </figure>
      </section>

      {/* Insurance */}
      <section className="pad pb-8">
        <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <h2 data-lines className="t3">We accept all major insurance plans including <em className="accent">PAAD, Medicaid, and Medicare Part D Plans.</em></h2>
          <p data-up className="text-[15px] text-slate">Texas Road Pharmacy is not affiliated with any insurance company or agent, and this information is for general knowledge purposes only. Insurance information is subject to change.</p>
        </div>
        <div data-up className="mt-12"><LogoSwap logos={insurers} /></div>
      </section>
    </PageMotion>
  );
}
