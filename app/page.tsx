import Image from "next/image";
import Link from "next/link";
import { Hours, OpenNow } from "@/components/hours";
import { PageMotion } from "@/components/page-motion";
import { LogoSwap } from "@/components/logo-swap";
import { Panels } from "@/components/panels";
import { Arrow, Button, MaybeLink, Stars } from "@/components/ui";
import { links, mapHref, site, telHref } from "@/lib/site";

const stores = [
  { href: links.appStore, top: "Download on the", name: "App Store", d: "M17 12.5c0-2.5 2-3.7 2.1-3.8a4.6 4.6 0 0 0-3.6-2c-1.5-.1-3 .9-3.700.9-.8 0-2-.9-3.2-.8a4.8 4.8 0 0 0-4 2.4c-1.700 3-.4 7.400 1.200 9.800.8 1.200 1.800 2.500 3.100 2.500 1.200-.1 1.700-.8 3.200-.8s1.900.8 3.200.8 2.200-1.200 3-2.400c1-1.400 1.300-2.700 1.400-2.800-.1 0-2.700-1-2.700-3.800zM14.600 5.200c.7-.8 1.100-2 1-3.200-1 0-2.200.7-2.900 1.500-.6.7-1.200 1.900-1 3 1.100.1 2.200-.5 2.900-1.300z" },
  { href: links.googlePlay, top: "GET IT ON", name: "Google Play", d: "M4 1.5v21L21 12z" },
];

const specialties = [
  { name: "Pain Management", img: "knee", focus: "object-[60%_50%]" },
  { name: "Hormone Therapy", img: "hug", focus: "object-[50%_35%]" },
  { name: "Pediatric", img: "pediatric", focus: "object-[60%_40%]" },
];

const services = [
  { title: "Free Medication Delivery", img: "/pics/delivery.jpg", focus: "object-[50%_30%]", href: "/services", text: "Our free delivery service brings the store to your door. This service is available throughout Old Bridge and the surrounding communities." },
  { title: "Immunizations", img: "/pics/vaccine.jpg", focus: "object-[50%_22%]", href: "/services", text: "We are proud to offer a variety of vaccines, including flu, COVID-19, shingles, and more. Book your next vaccine with our pharmacy today!" },
  { title: "Compounding Services", img: "/pics/mixing.jpg", focus: "object-[50%_50%]", href: "/compounding", text: "With compounding, we can work with your doctor to customize your medication so it is your perfect fit. We can compound your pet’s meds, too!" },
  { title: "Nutritional Supplements", img: "/pics/supplements.jpg", focus: "object-[65%_50%]", href: "/services", text: "We stock affordable, quality products to give your body the boost it needs to stay healthy." },
];

const reviews = [
  { author: "Curtis", text: "Still the best pharmacy around. Everyone is very helpful and they get your scripts to you quickly. Pharmacists are always available to answer any question." },
  { author: "Jeannine", text: "I've been using Texas Road Pharmacy for several months now and I find the staff to be very helpful, kind, and courteous. Also, never had a problem with delivery. I really don't know how anyone could say otherwise." },
  { author: "Mari-Celeste", text: "I have been a customer at Texas Road Pharmacy for 2 years. I could not be happier with the service provided by the pharmacists and staff..." },
];

const call = <a href={telHref} className="link">{site.phone}</a>;

// Only the first answer was readable in the old screenshots. The others were collapsed, so these are
// short stand-ins built from facts elsewhere on the old site, to be replaced with the real answers.
const faqs = [
  { q: "What are your hours?", a: <>Our hours are as follows, Monday to Friday 9 a.m. to 6 p.m., Saturday 9 a.m. to 3 p.m., and Sunday 9 a.m. to 1 p.m.</> },
  { q: "How do I refill my prescription?", a: <>Use our <Link href="/refill" className="link">refill page</Link> or call us at {call}.</> },
  { q: "What do I do if I want to start with your pharmacy?", a: <>Use our <Link href="/transfer" className="link">transfer page</Link> or call us at {call}.</> },
  { q: "Do you offer medication delivery?", a: <>Our free delivery service brings the store to your door. This service is available throughout Old Bridge and the surrounding communities.</> },
  { q: "Can you help me with my questions I have about the medications I am taking?", a: <>Call us at {call}.</> },
  { q: "Why should I switch to your pharmacy?", a: <>See <Link href="/testimonials" className="link">what our customers say about us</Link>.</> },
];

const insurers = [
  ["express-scripts", "Express Scripts"], ["optum", "Optum"], ["clover", "Clover"], ["amerigroup", "Amerigroup RealSolutions in healthcare"], ["silverscript", "SilverScript"],
  ["aarp", "AARP"], ["horizon", "Horizon Blue Cross Blue Shield"], ["aetna-purple", "Aetna"], ["medco", "Medco"], ["cvs-caremark", "CVS Caremark"],
  ["wellcare", "WellCare"], ["aetna", "Aetna"], ["cigna", "Cigna"], ["unitedhealthcare", "United Healthcare"], ["humana", "Humana"],
];

export default function Home() {
  return (
    <PageMotion>
      <section data-fx="window" className="lg:motion-safe:h-[270svh]">
        <div className="lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:h-svh lg:motion-safe:overflow-clip">
          <div data-hero-photo className="on-dark relative h-svh min-h-[640px] overflow-clip bg-deep text-white">
            <div className="absolute inset-0 lg:left-[30%]"><Image src="/pics/shelf.jpg" alt="A pharmacist taking a bottle from a glass-fronted cabinet" width={2600} height={1734} preload sizes="(min-width: 64rem) 80vw, 180vw" className="cover settle object-[56%_35%]" /></div>
            <div data-hero-swap className="absolute inset-0 opacity-0"><Image src="/pics/mixing.jpg" alt="" width={2000} height={1334} sizes="50vw" className="cover object-[50%_55%]" /></div>
            <div data-hero-shade className="absolute inset-0 bg-[linear-gradient(90deg,#17181b_30%,rgb(23_24_27/0.6)_48%,rgb(23_24_27/0)_72%)] max-lg:bg-[linear-gradient(0deg,rgb(23_24_27/0.95)_20%,rgb(23_24_27/0.2)_75%)]" />
            <div data-hero-text className="pad absolute inset-x-0 bottom-0 pb-12 lg:top-[92px] lg:flex lg:flex-col lg:justify-center lg:pb-0">
              <h1>
                <span className="rise block font-sans text-[clamp(1.05rem,1.3vw,1.3rem)] font-semibold text-gold">Texas Road Pharmacy</span>
                <span data-lines className="t1 mt-4 block max-w-[10em] lg:max-w-[44vw] lg:text-[clamp(2.8rem,min(4.6vw,9svh),5.6rem)]">Your local community and family pharmacy in <em className="accent">Old Bridge, NJ!</em></span>
              </h1>
              <div className="rise mt-9 flex flex-col items-start gap-8 [animation-delay:.5s]">
                <div className="flex flex-wrap gap-3">
                  <Button href="/transfer" kind="gold">Transfer Your Prescriptions</Button>
                  <Button href="/refill" kind="line" arrow={false}>Refill</Button>
                </div>
                <div className="border-l border-gold pl-5 max-lg:hidden lg:mt-4 [&_.text-slate]:text-white/80"><OpenNow /></div>
              </div>
            </div>
          </div>
          <div data-hero-next className="pad py-24 lg:py-32 lg:motion-safe:pointer-events-none lg:motion-safe:*:opacity-0 lg:motion-safe:absolute lg:motion-safe:inset-y-0 lg:motion-safe:left-0 lg:motion-safe:flex lg:motion-safe:w-[52vw] lg:motion-safe:flex-col lg:motion-safe:justify-center lg:motion-safe:py-0 lg:motion-safe:pt-[6svh]">
            <h2 className="t2">Personalized <em className="accent">Medication</em></h2>
            <p className="lead mt-8 max-w-[34em]">Your health concerns are yours – nobody has the exact same concerns as you. Shouldn’t your medications be just as unique?</p>
            <p className="lead mt-5 max-w-[34em]">Our expert compounding team will work with your doctor to customize your medication so it is a perfect fit for you. We can compound your pet’s meds, too!</p>
          </div>
        </div>
      </section>

      <section className="pad py-24 lg:py-36">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-8 lg:mb-16">
          <h2 data-lines className="t1"><em className="accent">Services</em></h2>
          <Button href="/services">View All Services</Button>
        </div>
        <div data-up><Panels items={services} /></div>
      </section>

      <section data-fx="split" className="on-dark grid overflow-clip bg-deep text-white lg:min-h-[calc(100svh-92px)] lg:grid-cols-2">
        <div className="pad flex flex-col justify-center py-24 lg:py-20">
          <h2 className="t1">{["Shop.", "Earn.", "Save!"].map((w, i) => <span key={w} data-word className={`block ${i === 2 ? "text-gold" : ""}`}>{w}</span>)}</h2>
          <p data-item className="lead mt-8 max-w-[34em] text-white/85">You have our pharmacy rewards right in the palm of your hand when you download our mobile app! Sign up for our loyalty program and get rewarded fast with redeemable points on various products. Download it for FREE today on your mobile device!</p>
          <div data-item className="mt-10 flex flex-wrap gap-3">
            {stores.map((s) => (
              <MaybeLink key={s.name} href={s.href} className="flex h-[64px] items-center gap-3 rounded-2xl border border-white/30 bg-white pr-6 pl-4 text-navy transition-colors duration-300 hover:bg-gold">
                <svg viewBox="0 0 24 24" aria-hidden className="size-8 shrink-0"><path fill="currentColor" d={s.d} /></svg>
                <span className="leading-none"><span className="block text-[13px]">{s.top}</span><span className="mt-1 block text-[20px] font-semibold whitespace-nowrap">{s.name}</span></span>
              </MaybeLink>
            ))}
          </div>
        </div>
        <div data-split-photo className="relative min-h-[460px] overflow-hidden"><Image src="/pics/phone.jpg" alt="A woman smiling at her phone" width={2600} height={1463} sizes="(min-width: 64rem) 50vw, 100vw" className="cover object-[62%_50%]" /></div>
      </section>

      {/* Specialties: big numbered names beside one framed photo, which changes as each name comes up */}
      <section data-fx="stage" className="bg-mist lg:motion-safe:h-[320svh]">
        <div className="pad grid gap-12 py-24 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-[clamp(40px,6vw,110px)] lg:py-0 lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:h-svh lg:motion-safe:pt-[92px]">
          <div>
            <p className="font-semibold text-blue">Compounding</p>
            <h2 data-lines className="t2 mt-3 max-w-[12em]">Featured Compounding <em className="accent">Specialties</em></h2>
            <ol className="mt-10 border-t border-navy/15 lg:mt-14">
              {specialties.map((s, i) => (
                <li key={s.name} data-stage-name data-on={i === 0} className="group border-b border-navy/15">
                  <Link href="/compounding" className="flex items-center gap-6 py-5 lg:py-6">
                    <span className="w-10 font-semibold text-gold tabular-nums">0{i + 1}</span>
                    <span className="font-display text-[clamp(1.8rem,3.2vw,3.4rem)] leading-none font-semibold tracking-[-0.04em] transition-[color,translate] duration-500 ease-out-soft lg:text-navy/25 lg:group-hover:translate-x-3 lg:group-data-[on=true]:translate-x-3 lg:group-data-[on=true]:text-navy">{s.name}</span>
                    <Arrow className="ml-auto size-6! transition-opacity duration-500 lg:opacity-0 lg:group-data-[on=true]:opacity-100" />
                  </Link>
                  <div className="photo mb-6 aspect-[4/3] lg:hidden"><Image src={`/pics/${s.img}.jpg`} alt="" width={2600} height={1734} sizes="100vw" className={s.focus} /></div>
                </li>
              ))}
            </ol>
            <div className="mt-10"><Button href="/services">View All Services</Button></div>
          </div>
          <div className="relative max-lg:hidden">
            <div className="relative aspect-[4/5] max-h-[calc(100svh-180px)] w-full overflow-hidden rounded-[32px] bg-sky">
              {specialties.map((s, i) => (
                <div key={s.img} data-stage-pic className="absolute inset-0 overflow-hidden" style={i ? { clipPath: "inset(100% 0% 0% 0%)" } : undefined}>
                  <Image src={`/pics/${s.img}.jpg`} alt="" width={2600} height={1734} sizes="45vw" className={`cover ${s.focus}`} />
                </div>
              ))}
              <span className="absolute bottom-0 left-0 z-1 h-1.5 w-full origin-left bg-gold" data-stage-bar style={{ transform: "scaleX(0.33)" }} />
            </div>
            <p aria-hidden className="absolute -bottom-10 left-0 text-[15px] font-semibold text-slate tabular-nums"><span data-stage-count>01</span> / 0{specialties.length}</p>
          </div>
        </div>
      </section>

      <section data-fx="belts" className="overflow-clip bg-paper py-24 lg:py-40">
        <div className="pad flex flex-wrap items-end justify-between gap-8">
          <h2 data-lines className="t2 max-w-[12em]">What Our Customers <em className="accent">Say About Us</em></h2>
          <Button href="/testimonials">Leave us a review</Button>
        </div>
        <div className="mt-16 space-y-5 lg:mt-24">
          {[0, 1].map((row) => (
            <div key={row} data-row className="flex w-max gap-5 pl-5" aria-hidden={row === 1 || undefined}>
              {[...reviews, ...reviews, ...reviews].map((r, i) => (
                <figure key={i} aria-hidden={(row === 0 && i >= reviews.length) || undefined} className={`flex w-[82vw] shrink-0 flex-col rounded-[28px] p-8 sm:w-[520px] lg:p-11 ${(i + row) % 2 ? "on-dark bg-deep text-white" : "bg-mist"}`}>
                  <div className="flex items-center justify-between gap-4"><Stars className="h-5" /><span aria-hidden className="font-serif text-[4.5rem] leading-[0.6] text-gold italic">“</span></div>
                  <blockquote className="mt-6 mb-10 text-[clamp(1.1rem,1.35vw,1.35rem)] leading-[1.55]">{r.text}</blockquote>
                  <figcaption className="mt-auto flex items-center gap-3.5">
                    <span aria-hidden className="flex size-11 items-center justify-center rounded-full bg-gold font-semibold text-deep">{r.author[0]}</span>
                    <span><span className="block font-semibold">{r.author}</span><span className="text-[14px] opacity-70">Google review</span></span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </section>

      <section className="grid bg-mist lg:grid-cols-[0.8fr_1fr]">
        <div className="relative max-lg:hidden"><div className="sticky top-0 h-svh p-[clamp(20px,5vw,88px)] pr-0"><div data-fx="iris" className="relative size-full overflow-hidden rounded-[36px]"><Image src="/pics/advice.jpg" alt="A pharmacist helping a customer with her medication" width={2600} height={1734} sizes="50vw" className="cover object-[26%_50%]" /></div></div></div>
        <div className="pad py-24 lg:py-[clamp(90px,12svh,150px)]">
          <h2 data-lines className="t2">Frequently Asked <em className="accent">Questions</em></h2>
          <div className="mt-12 border-b border-navy/25 lg:mt-16">
            {faqs.map((f, i) => (
              <details key={f.q} name="faq" open={i === 0} className="faq group border-t border-navy/25">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-display text-[clamp(1.15rem,1.45vw,1.45rem)] font-semibold tracking-[-0.02em] leading-[1.25] lg:py-7 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <svg viewBox="0 0 24 24" aria-hidden className="size-7 shrink-0 transition-[rotate] duration-500 ease-out-soft group-open:rotate-45"><path d="M12 3v18M3 12h18" stroke="currentColor" strokeWidth={1.2} /></svg>
                </summary>
                <p className="lead max-w-[54ch] pr-8 pb-8">{f.a}</p>
              </details>
            ))}
          </div>
          <a href={telHref} data-up className="group mt-12 inline-flex items-center gap-4 text-[clamp(1.2rem,1.6vw,1.5rem)] font-semibold"><span className="ruled">Call Us {site.phone}</span><Arrow /></a>
        </div>
      </section>

      <section className="pad py-24 lg:py-40">
        <div className="grid items-end gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-24">
          <h2 data-lines className="t2">We accept all major insurance plans including <em className="accent">PAAD, Medicaid, and Medicare Part D Plans.</em></h2>
          <p data-up className="text-[16px] text-slate">Texas Road Pharmacy is not affiliated with any insurance company or agent, and this information is for general knowledge purposes only. Insurance information is subject to change.</p>
        </div>
        <div data-up className="mt-16 lg:mt-24"><LogoSwap logos={insurers as [string, string][]} /></div>
      </section>

      <section data-fx="blinds" className="relative h-[88svh] overflow-hidden bg-paper lg:h-svh">
        <Image src="/pics/storefront.jpg" alt="The Texas Road Pharmacy storefront, with window signs for free deliveries and prescriptions" width={1224} height={1068} sizes="100vw" className="cover object-[50%_46%]" />
        <div aria-hidden className="absolute -inset-x-px inset-y-0 flex motion-reduce:hidden">{[0, 1, 2, 3, 4, 5, 6].map((n) => <span key={n} data-slat className="-mx-px flex-1 origin-left bg-paper" />)}</div>
        <div className="absolute bottom-0 left-0 w-full rounded-[28px] bg-paper p-8 sm:bottom-[clamp(20px,5vw,88px)] sm:left-[clamp(20px,5vw,88px)] sm:w-[440px] lg:p-11">
          <h2 className="t3">Visit Us</h2>
          <p className="mt-3">{site.street}, {site.city}</p>
          <Hours className="mt-4" />
          <a href={mapHref} aria-label="Open the map" className="absolute top-4 right-4 flex size-14 items-center justify-center rounded-full bg-gold text-deep"><Arrow /></a>
        </div>
      </section>
    </PageMotion>
  );
}
