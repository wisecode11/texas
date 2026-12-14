import Image from "next/image";
import Link from "next/link";
import { FlipWords } from "@/components/flip-words";
import { HeroReel } from "@/components/hero-reel";
import { ImageTrail } from "@/components/image-trail";
import { Hours, StoreStatus } from "@/components/hours";
import { PageMotion } from "@/components/page-motion";
import { LogoSwap } from "@/components/logo-swap";
import { Panels } from "@/components/panels";
import { Arrow, Button, MaybeLink, Stars } from "@/components/ui";
import { insurers } from "@/lib/insurers";
import { links, mapHref, site, telHref } from "@/lib/site";

// Photos for the hero trail, served small through the image optimizer
const trail = ["advice", "delivery", "vaccine", "mixing", "hug", "pediatric"].map((n) => `/_next/image?url=%2Fpics%2F${n}.jpg&w=384&q=70`);

const stores = [
  { href: links.appStore, top: "Download on the", name: "App Store", d: "M17 12.5c0-2.5 2-3.7 2.1-3.8a4.6 4.6 0 0 0-3.6-2c-1.5-.1-3 .9-3.700.9-.8 0-2-.9-3.2-.8a4.8 4.8 0 0 0-4 2.4c-1.700 3-.4 7.400 1.200 9.800.8 1.200 1.800 2.500 3.100 2.500 1.200-.1 1.700-.8 3.200-.8s1.900.8 3.200.8 2.200-1.200 3-2.400c1-1.400 1.300-2.700 1.400-2.800-.1 0-2.700-1-2.700-3.800zM14.600 5.200c.7-.8 1.100-2 1-3.200-1 0-2.200.7-2.900 1.500-.6.7-1.200 1.900-1 3 1.100.1 2.200-.5 2.900-1.300z" },
  { href: links.googlePlay, top: "GET IT ON", name: "Google Play", d: "M4 1.5v21L21 12z" },
];

const specialties = [
  { img: "dermatology", name: "Dermatology", line: "Our compounding pharmacists can improve both the aesthetic and therapeutic characteristics of individually customized medications, providing alternatives and unique advantages for the dermatology industry." },
  { img: "dental", name: "Dental", line: "Trips to the dentist do not have to include unnecessary anxiety or discomfort." },
  { img: "hormone-replacement", name: "Hormone Replacement", line: "Anyone who has been through puberty knows that hormones have a powerful effect on one’s body." },
  { img: "pain", name: "Pain Management", line: "Acute pain easily can evolve into chronic pain, which can become difficult to treat." },
  { img: "pediatrics", name: "Pediatrics", line: "It’s no secret that most kids don’t like taking medicine." },
  { img: "veterinary", name: "Veterinary", line: "If you are like most pet owners you hate seeing your pet sick and you may hate the headache of getting them to take their medication even more." },
  { img: "podiatry", name: "Podiatry", line: "We put a lot of pressure on our feet, and we often take them for granted until they start to ache." },
  { img: "sports-joggers", name: "Sports Medicine", line: "Whether you're a workout enthusiast who needs to soothe aches, a high school player recovering from a sport injury, or a weekend warrior trying to ease pain during the work week, compounding can provide serious benefits for every kind of athlete." },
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


export default function Home() {
  return (
    <PageMotion>
      {/* Opening: real photos trail the pointer behind a large headline; a badge turns in the corner */}
      <section data-fx="hero" className="relative isolate flex h-svh min-h-[640px] flex-col items-center justify-center overflow-clip bg-paper px-5 text-center">
        <ImageTrail images={trail} />
        <div className="relative z-2 flex flex-col items-center pt-16">
          <div aria-hidden className="absolute -inset-x-[12%] -inset-y-[18%] -z-1 bg-[radial-gradient(closest-side,var(--color-paper)_62%,rgb(244_239_230/0))]" />
          <div data-hero-in className="rounded-full border border-line bg-white/80 px-4 py-2 backdrop-blur"><StoreStatus compact /></div>
          <h1 data-hero-title className="mt-8 max-w-[14ch] font-display text-[clamp(3rem,min(7.4vw,13svh),9rem)] leading-[0.94] font-semibold tracking-[-0.06em]">
            Your local community and family pharmacy in <em className="accent">Old Bridge, NJ!</em>
          </h1>
          <p data-hero-in className="mt-8 flex items-center gap-3 text-[clamp(1.1rem,1.5vw,1.45rem)]">
            <span aria-hidden className="size-2.5 rounded-full bg-gold" />
            <FlipWords words={["Free Medication Delivery", "Immunizations", "Compounding Services", "Nutritional Supplements"]} className="font-semibold" />
          </p>
          <div data-hero-in className="mt-10 flex flex-wrap justify-center gap-3">
            <Button href="/transfer">Transfer Your Prescriptions</Button>
            <Button href="/refill" kind="line" arrow={false}>Refill</Button>
          </div>
        </div>
        <a href={telHref} data-hero-in aria-label={`Call us at ${site.phone}`} className="group absolute right-[clamp(16px,4vw,64px)] bottom-[clamp(16px,5svh,48px)] z-2 flex size-[clamp(104px,9vw,140px)] items-center justify-center max-sm:hidden">
          <svg viewBox="0 0 200 200" aria-hidden className="absolute inset-0 size-full animate-[spin_16s_linear_infinite] motion-reduce:animate-none">
            <defs><path id="ring" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1-156 0" /></defs>
            <text className="fill-navy text-[15.5px] font-semibold tracking-[0.32em] uppercase"><textPath href="#ring">Texas Road Pharmacy • Old Bridge, NJ •</textPath></text>
          </svg>
          <span className="flex size-[46%] items-center justify-center rounded-full bg-deep text-gold transition-transform duration-500 ease-out-soft group-hover:scale-110">
            <svg viewBox="0 0 24 24" aria-hidden className="size-[42%]"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" /></svg>
          </span>
        </a>
        <p data-hero-in aria-hidden className="absolute bottom-[clamp(16px,5svh,48px)] left-[clamp(16px,4vw,64px)] z-2 text-[13px] font-semibold tracking-[0.2em] text-slate uppercase max-lg:hidden">{site.street} · {site.city}</p>
      </section>

      {/* Personalized medication: the words light up as they are read, beside footage from a pharmacy */}
      <section className="pad py-24 lg:py-36">
        <div className="mx-auto grid max-w-[1320px] items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <div>
            <p className="font-semibold text-[#8b5e1a]">Compounding</p>
            <h2 data-lines className="t2 mt-4">Personalized <em className="accent">Medication</em></h2>
            <p data-fx="read" className="mt-8 font-display text-[clamp(1.4rem,2.3vw,2.4rem)] leading-[1.25] font-semibold tracking-[-0.03em]">Your health concerns are yours – nobody has the exact same concerns as you. Shouldn’t your medications be just as unique? Our expert compounding team will work with your doctor to customize your medication so it is a perfect fit for you. We can compound your pet’s meds, too!</p>
            <div data-up className="mt-10"><Button href="/compounding">What is Compounding?</Button></div>
          </div>
          <div data-up className="on-dark relative aspect-[4/5] overflow-hidden rounded-[32px] bg-deep text-white lg:rounded-[40px]">
            <HeroReel poster="/pics/shelf.jpg" clips={[{ src: "/videos/shelves.mp4", from: 0 }, { src: "/videos/closeup.mp4", from: 4 }]} />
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

      {/* Specialties: a row of cards that turn in 3D as they pass the middle of the screen */}
      <section data-fx="flow" className="on-dark relative mx-3 mt-20 overflow-clip rounded-[32px] lg:mt-28 bg-deep text-white lg:mx-5 lg:rounded-[40px]">
        <div className="lg:motion-safe:sticky lg:motion-safe:top-0 lg:motion-safe:flex lg:motion-safe:h-svh lg:motion-safe:flex-col lg:motion-safe:justify-start">
          <div className="pad flex flex-wrap items-end justify-between gap-6 pt-20 lg:pt-[112px]">
            <h2 data-lines className="t2 max-w-[14em]">Featured Compounding <em className="accent">Specialties</em></h2>
            <div className="flex items-center gap-6">
              <p aria-hidden className="font-display text-[clamp(2.4rem,3.4vw,3.4rem)] leading-none font-semibold tracking-[-0.05em] text-white/35 tabular-nums max-lg:hidden"><b data-flow-n className="text-white">01</b>/0{specialties.length}</p>
              <Button href="/compounding" kind="gold">View All</Button>
            </div>
          </div>
          <ul data-flow-track className="flex w-max gap-6 px-[clamp(20px,5vw,88px)] py-12 lg:gap-10 lg:motion-safe:px-[calc(50vw-min(400px,28vw,46svh)/2)] max-lg:w-auto max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto lg:[perspective:1500px] lg:py-[6svh]">
            {specialties.map((s, i) => (
              <li key={s.name} data-flow-card className="w-[min(360px,78vw)] shrink-0 snap-center lg:w-[min(400px,28vw,46svh)] lg:[transform-style:preserve-3d]">
                <Link href="/compounding" className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-white/10 bg-[#222327] shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)]">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={`/pics/${s.img}-card.jpg`} alt="" width={1200} height={800} sizes="(min-width: 64rem) 400px, 78vw" className="cover object-[50%_30%] transition-transform duration-[1200ms] ease-out-soft group-hover:scale-[1.06]" />
                    <span className="absolute top-4 left-4 rounded-full bg-deep/70 px-3 py-1 text-[13px] font-semibold text-gold tabular-nums backdrop-blur">0{i + 1}</span>
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="text-[1.6rem] leading-tight tracking-[-0.03em]">{s.name}</h3>
                    <p className="mt-3 line-clamp-3 text-[15px] leading-[1.6] text-white/65">{s.line}</p>
                    <span className="mt-auto flex items-center gap-2 pt-6 font-semibold text-gold">Learn more<span className="transition-transform duration-300 group-hover:translate-x-1"><Arrow /></span></span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <div aria-hidden className="pad pb-16 max-lg:hidden"><span className="block h-[2px] overflow-hidden rounded-full bg-white/10"><span data-flow-bar className="block h-full origin-left scale-x-0 bg-gold" /></span></div>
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
        <div data-up className="mt-16 lg:mt-24"><LogoSwap logos={insurers} /></div>
      </section>

      {/* Visit: today's status and hours beside the map of the store */}
      <section className="px-3 lg:px-5">
        <div className="grid gap-3 lg:grid-cols-[0.9fr_1.1fr] lg:gap-5">
          <div className="on-dark flex flex-col justify-between gap-12 rounded-[32px] bg-deep p-8 text-white sm:p-12 lg:rounded-[40px] lg:p-16">
            <div>
              <h2 data-lines className="t2">Visit <em className="accent">Us</em></h2>
              <a href={mapHref} className="mt-6 block text-[clamp(1.3rem,2vw,1.9rem)] leading-snug font-semibold tracking-[-0.02em] hover:text-gold">{site.street}<br />{site.city}</a>
            </div>
            <div data-up className="border-t border-white/20 pt-8 [&_.text-slate]:text-white/65"><StoreStatus /></div>
            <div data-rises className="[&_dl>div]:border-white/15"><Hours /></div>
            <div className="flex flex-wrap gap-3">
              <Button href={mapHref} kind="gold">Get Directions</Button>
              <Button href={telHref} kind="line" arrow={false}>{site.phone}</Button>
            </div>
          </div>
          <div data-fx="unfold" className="relative min-h-[460px] overflow-hidden rounded-[32px] bg-mist lg:rounded-[40px]">
            <iframe title="Map to Texas Road Pharmacy, 1183 Englishtown Rd, Old Bridge NJ" loading="lazy" referrerPolicy="no-referrer" src="https://www.google.com/maps?q=Texas+Road+Pharmacy+1183+Englishtown+Rd+Old+Bridge+NJ+08857&output=embed" className="absolute inset-0 size-full border-0 grayscale-[0.35]" />
            <a href={mapHref} className="group absolute bottom-5 left-5 flex max-w-[calc(100%-40px)] items-center gap-4 rounded-[22px] bg-paper py-3 pr-3 pl-4 shadow-[0_24px_50px_-20px_rgb(0_0_0/0.45)]">
              <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-gold text-deep">
                <span aria-hidden className="absolute inset-0 animate-[pulse-ring_2s_ease-out_infinite] rounded-full bg-gold" />
                <svg viewBox="0 0 24 24" aria-hidden className="relative size-5"><path d="M12 21s7-6 7-11.5A7 7 0 0 0 5 9.5C5 15 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" fill="none" stroke="currentColor" strokeWidth={1.8} /></svg>
              </span>
              <span className="leading-tight"><span className="block font-semibold">Texas Road Pharmacy</span><span className="text-[14px] text-slate">{site.street}, {site.city}</span></span>
              <span className="ml-2 flex size-10 shrink-0 items-center justify-center rounded-full bg-deep text-white transition-transform group-hover:rotate-[-45deg]"><Arrow /></span>
            </a>
          </div>
        </div>
      </section>
    </PageMotion>
  );
}
