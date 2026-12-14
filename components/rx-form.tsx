"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { site, telHref } from "@/lib/site";
import { OpenNow } from "./hours";
import { PendingForm } from "./pending-form";
import { PageMotion } from "./page-motion";
import { Arrow } from "./ui";

type FieldProps = { id: string; label?: string; hint?: string; required?: boolean; type?: string; placeholder?: string; area?: boolean; half?: boolean; autoComplete?: string };

const Star = () => <span className="text-[#c0271a]"> *</span>;

/** One input. `label` is the bold text above; `hint` is the small text below, which labels the input when there is no `label`. */
export function Field({ id, label, hint, required, type = "text", placeholder, area, half, autoComplete }: FieldProps) {
  const props = { id, name: id, required, placeholder, autoComplete, className: "input", "aria-describedby": label && hint ? `${id}-hint` : undefined };
  return (
    <div className={half ? "" : "sm:col-span-2"}>
      {label && <label htmlFor={id} className="block font-semibold">{label}{required && <Star />}</label>}
      {area ? <textarea {...props} rows={5} /> : <input {...props} type={type} />}
      {hint && (label
        ? <p id={`${id}-hint`} className="mt-2 text-[15px] text-slate">{hint}</p>
        : <label htmlFor={id} className="mt-2 block text-[15px] text-slate">{hint}</label>)}
    </div>
  );
}

export function Group({ legend, required, children }: { legend?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <fieldset className="mt-9 first:mt-0">
      {legend && <legend className="mb-2 font-semibold">{legend}{required && <Star />}</legend>}
      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export function NameFields() {
  return (
    <Group legend="Name" required>
      <Field id="first-name" hint="First Name" required half autoComplete="given-name" />
      <Field id="last-name" hint="Last Name" required half autoComplete="family-name" />
    </Group>
  );
}

export function AddressFields() {
  return (
    <Group legend="Address" required>
      <Field id="street" hint="Street Address" required autoComplete="address-line1" />
      <Field id="street-2" hint="Street Address Line 2" autoComplete="address-line2" />
      <Field id="city" hint="City" required half autoComplete="address-level2" />
      <Field id="state" hint="State / Province" required half autoComplete="address-level1" />
      <Field id="zip" hint="Postal / Zip Code" required autoComplete="postal-code" />
    </Group>
  );
}

const photos = {
  transfer: { src: "/pics/advice.jpg", alt: "A pharmacist helping a customer with her medication", focus: "object-[28%_50%]" },
  refill: { src: "/pics/reading.jpg", alt: "A customer reading the label on her medication", focus: "object-[60%_45%]" },
};

/** The form beside a tall photo, with a bar that fills as the required answers go in. */
export function RxPage({ heading, title, mode, children }: { heading: string; title: string; mode: keyof typeof photos; children: React.ReactNode }) {
  const form = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState({ n: 0, of: 1 });

  const measure = () => {
    const need = [...form.current!.querySelectorAll<HTMLInputElement>(":is(input,textarea):required")];
    setDone({ n: need.filter((i) => i.validity.valid).length, of: need.length });
  };
  useEffect(() => {
    const t = setTimeout(measure); // answers the browser restored
    return () => clearTimeout(t);
  }, []);

  const p = photos[mode];
  const share = done.n / done.of;
  return (
    <PageMotion>
      <div className="grid lg:grid-cols-[0.85fr_1fr]">
        <aside className="on-dark relative flex min-h-[560px] flex-col justify-end overflow-hidden bg-deep px-[clamp(20px,5vw,88px)] pt-36 pb-12 text-white lg:sticky lg:top-0 lg:h-svh">
          <Image src={p.src} alt={p.alt} width={2600} height={1734} preload sizes="(min-width: 64rem) 46vw, 100vw" className={`cover settle ${p.focus}`} />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgb(23_24_27/0.92)_15%,rgb(23_24_27/0.1)_70%)]" />
          <div className="relative">
            <h1 className="font-display font-semibold text-[clamp(4rem,9vw,10rem)] leading-[0.9] tracking-[-0.045em] unveil">{heading}</h1>
            <div className="rise mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-white/25 pt-6 [animation-delay:.4s] [&_.text-slate]:text-white/80">
              <OpenNow />
              <a href={telHref} className="btn [--face:var(--color-gold)] [--ink-on:var(--color-deep)] [--ink:var(--color-deep)] [--sweep:#fff]">{site.phone}</a>
            </div>
          </div>
        </aside>
        <div ref={form} onInput={measure} className="pad pt-16 pb-24 lg:pt-36">
          <PendingForm noticeClassName="mt-6 bg-[#fdecea] px-6 py-4 text-[#8f1d13]">
            <div className="sticky top-[84px] z-1 -mx-2 bg-paper px-2 pt-4 pb-5">
              <h2 className="t3">{title}</h2>
              <div className="mt-4 flex items-center gap-4 text-[14px] font-semibold tabular-nums">
                <span className="relative h-1 flex-1 bg-line"><span className="absolute inset-y-0 left-0 w-full origin-left bg-gold transition-transform duration-700 ease-out-soft" style={{ transform: `scaleX(${share})` }} /></span>
                <span aria-hidden>{Math.round(share * 100)}%</span>
              </div>
            </div>
            <div data-fx="form" className="mt-6">{children}</div>
            <button type="submit" className="btn mt-12 w-full cursor-pointer [--face:var(--color-deep)] [--ink-on:var(--color-deep)] [--ink:#fff] [--sweep:var(--color-gold)]">Submit<Arrow /></button>
          </PendingForm>
        </div>
      </div>
    </PageMotion>
  );
}
