import type { Metadata } from "next";
import Image from "next/image";
import { Hours, OpenNow } from "@/components/hours";
import { PageMotion } from "@/components/page-motion";
import { PendingForm } from "@/components/pending-form";
import { Arrow } from "@/components/ui";
import { mapHref, site, telHref } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us" };

const fields = [
  { id: "first-name", label: "First name", type: "text", auto: "given-name", wide: false },
  { id: "last-name", label: "Last name", type: "text", auto: "family-name", wide: false },
  { id: "email", label: "Email *", type: "email", auto: "email", required: true, wide: true },
];

export default function Contact() {
  const row = "group flex items-center justify-between gap-6 border-t border-white/25 py-6";
  return (
    <PageMotion>
      <section className="grid lg:min-h-svh lg:grid-cols-[1fr_1fr]">
        {/* Photo with the ways to reach us laid over it */}
        <div className="on-dark relative flex min-h-[640px] flex-col justify-end overflow-hidden bg-deep px-[clamp(20px,5vw,88px)] pt-36 pb-12 text-white lg:sticky lg:top-0 lg:h-svh">
          <Image src="/pics/counter.jpg" alt="A customer talking with a pharmacist" width={2000} height={1334} preload sizes="(min-width: 64rem) 50vw, 100vw" className="cover settle object-[45%_50%]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(23_24_27/0.95)_35%,rgb(23_24_27/0.3))]" />
          <div className="relative">
            <h1 className="t1 unveil">Get In <em className="accent">Contact</em></h1>
            <div className="rise mt-10 [animation-delay:.4s]">
              <a href={telHref} className={row}><span><span className="t3 block">{site.phone}</span><span className="text-white/75">Fax: {site.fax}</span></span><Arrow className="size-6!" /></a>
              <a href={mapHref} className={row}><span className="t3">{site.street}<br />{site.city}</span><Arrow className="size-6!" /></a>
              <div className="border-t border-white/25 pt-6 [&_.text-slate]:text-white/75"><OpenNow /></div>
            </div>
          </div>
        </div>
        <div className="pad py-20 lg:pt-40 lg:pb-24">
          <p data-up className="lead max-w-[36em] text-slate">If you have any questions or concerns please visit our pharmacy, call us at the number below, or simply fill out the form and we will get back to you soon!</p>
          <h2 data-lines className="t2 mt-14">Contact Us</h2>
          <PendingForm className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2" noticeClassName="bg-[#fdecea] px-5 py-4 text-[#8f1d13]">
            {fields.map((f) => (
              <div key={f.id} className={f.wide ? "sm:col-span-2" : ""}>
                <label htmlFor={f.id} className="block font-semibold">{f.label}</label>
                <input id={f.id} name={f.id} type={f.type} autoComplete={f.auto} required={f.required} className="input" />
              </div>
            ))}
            <div className="sm:col-span-2">
              <label htmlFor="message" className="block font-semibold">Message</label>
              <textarea id="message" name="message" rows={5} className="input" />
            </div>
            <button type="submit" className="btn cursor-pointer [--face:var(--color-deep)] [--ink-on:var(--color-deep)] [--ink:#fff] [--sweep:var(--color-gold)] sm:col-span-2 sm:justify-self-start">Submit<Arrow /></button>
          </PendingForm>
          <div data-up className="mt-16 border-t border-line pt-8"><h2 className="t3">Our Store Hours</h2><Hours className="mt-3 max-w-[480px]" /></div>
        </div>
      </section>
      <section data-fx="widen" className="overflow-hidden">
        <iframe title="Map to Texas Road Pharmacy" loading="lazy" referrerPolicy="no-referrer" src="https://www.google.com/maps?q=Texas+Road+Pharmacy+1183+Englishtown+Rd+Old+Bridge+NJ+08857&output=embed" className="block h-[480px] w-full border-0 lg:h-[80svh]" />
      </section>
    </PageMotion>
  );
}
