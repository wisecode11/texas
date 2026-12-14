import type { Metadata } from "next";
import Image from "next/image";
import { PageMotion } from "@/components/page-motion";
import { Button } from "@/components/ui";
import { links, telHref } from "@/lib/site";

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
                <div className="flex flex-col justify-center px-[clamp(20px,4.5vw,80px)] py-16 lg:pt-28">
                  <p data-item className="font-display font-semibold text-[clamp(4rem,8vw,8rem)] leading-none text-gold">0{i + 1}</p>
                  <h2 data-item className="t2 mt-6">{s.title}</h2>
                  <div data-item className="lead mt-7 max-w-[34em] text-white/85">{s.body}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageMotion>
  );
}
