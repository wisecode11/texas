import Image from "next/image";
import { links, mapHref, site, telHref } from "@/lib/site";
import { Hours } from "./hours";
import { Button, MaybeLink } from "./ui";

const social = [
  { label: "Facebook", href: links.facebook, d: "M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.8v8.4A12 12 0 0 0 24 12z" },
  { label: "Instagram", href: links.instagram, d: "M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H7zm5 2.7a4.3 4.3 0 1 1 0 8.6 4.3 4.3 0 0 1 0-8.6zm0 1.8a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM16.6 6.2a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z" },
  { label: "Twitter", href: links.twitter, d: "M12 0a12 12 0 1 1 0 24 12 12 0 0 1 0-24zm7 7.6c-.5.2-1 .4-1.6.5.6-.4 1-.9 1.2-1.6-.5.3-1.1.6-1.8.7a2.8 2.8 0 0 0-4.8 2.6c-2.3-.1-4.4-1.2-5.8-3-.7 1.3-.3 2.9.9 3.8-.5 0-.9-.1-1.3-.3 0 1.3.9 2.5 2.3 2.8-.4.1-.8.1-1.3 0 .4 1.1 1.4 1.9 2.6 2A5.7 5.7 0 0 1 5.3 16.3 8 8 0 0 0 17.6 9.2c.6-.4 1-.9 1.4-1.6z" },
  { label: "YouTube", href: links.youtube, d: "M5 4.5h14a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3zM10 8.5v7l6-3.5z" },
  { label: "TikTok", href: links.tiktok, d: "M16 1h-4v14.5a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V8.9a7 7 0 1 0 5.8 6.8V8.4A8.7 8.7 0 0 0 21 10V6a5 5 0 0 1-5-5z" },
  { label: "Blog", href: "/blog", d: "M7 2h6a5 5 0 0 1 5 5v1.5c0 1 .8 1.5 1.5 1.5H21v7a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm1 5a1.5 1.5 0 0 0 0 3h4a1.5 1.5 0 0 0 0-3H8zm0 7a1.5 1.5 0 0 0 0 3h7a1.5 1.5 0 0 0 0-3H8z" },
];

const policies: [string, string][] = [
  ["Privacy Policy", links.privacyPolicy],
  ["Notice of Privacy Practices", links.noticeOfPrivacyPractices],
  ["HIPAA Policy", links.hipaaPolicy],
  ["Return Policy", links.returnPolicy],
  ["Accessibility Statement", links.accessibility],
  ["Website by GRX Marketing®", links.websiteBy],
];

export function Footer() {
  return (
    <footer className="mt-auto pt-20 lg:pt-28">
      {/* The closing call: its own card, clear of the page above and the footer below */}
      <div className="px-3 lg:px-5">
      <div className="on-dark relative overflow-clip rounded-[32px] bg-deep py-20 text-white lg:rounded-[40px] lg:py-28">
        <div aria-hidden className="marquee absolute top-1/2 left-0 -translate-y-1/2 font-display text-[clamp(5rem,15vw,15rem)] leading-none font-semibold tracking-[-0.05em] whitespace-nowrap text-white/[0.05]">
          <span className="pr-[0.4em]">Texas Road Pharmacy · Old Bridge, NJ ·</span><span className="pr-[0.4em]">Texas Road Pharmacy · Old Bridge, NJ ·</span>
        </div>
        <div className="pad relative grid items-end gap-10 lg:grid-cols-[1.4fr_1fr]">
          <h2 className="t1">Ready To Join <em className="accent">Our Pharmacy?</em></h2>
          <div className="flex flex-wrap gap-3 lg:justify-end"><Button href="/transfer" kind="gold">Transfer Your Prescriptions</Button><Button href="/refill" kind="line" arrow={false}>Refill</Button></div>
        </div>
      </div>
      </div>
      <div className="on-dark mt-3 rounded-t-[32px] bg-deep text-white lg:mt-5 lg:rounded-t-[40px]">
      <div className="pad pt-20 pb-10 lg:pt-24">
        <div className="grid gap-x-12 gap-y-14 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1.2fr_0.8fr]">
          <div>
            <Image src="/logo-white.png" alt="Texas Road Pharmacy" width={423} height={235} className="h-auto w-[210px]" />
          </div>
          <div>
            <h2 className="t3">Visit Us</h2>
            <a href={mapHref} className="link mt-5 inline-block">{site.street}<br />{site.city}</a>
            <h2 className="t3 mt-9">Call Us</h2>
            <a href={telHref} className="link mt-4 inline-block">{site.phone}</a>
          </div>
          <div>
            <h2 className="t3">Our Store Hours</h2>
            <Hours className="mt-3" />
          </div>
          <div>
            <h2 className="t3">Follow Us</h2>
            <ul className="mt-5 flex flex-wrap gap-4">
              {social.map((s) => (
                <li key={s.label}><MaybeLink href={s.href} label={s.label} className="block"><svg viewBox="0 0 24 24" aria-hidden className="size-6"><path fill="currentColor" fillRule="evenodd" d={s.d} /></svg></MaybeLink></li>
              ))}
            </ul>
            <Image src="/images/pcca.jpg" alt="PCCA proud member" width={180} height={60} className="mt-9 mix-blend-screen invert" />
          </div>
        </div>
        <div className="mt-20 grid gap-6 border-t border-white/20 pt-8 text-[14px] leading-[1.65] text-white/75 lg:grid-cols-2 lg:gap-16">
          <p>
            © 2026 The content on this website is owned by Texas Road Pharmacy and our licensors. Do not copy any content (including images) without consent from all parties. All Rights Reserved
            {policies.map(([label, href]) => (
              <span key={label}> | <MaybeLink href={href} className={href ? "link" : ""}>{label}</MaybeLink></span>
            ))}
          </p>
          <p>The information provided on this website is for informational purposes only and is not intended as a substitute for professional medical advice, diagnosis, or treatment. Please consult your healthcare provider with questions concerning any medical condition. While we try to update our content often, medical information changes rapidly. Therefore, some information may be out of date.</p>
        </div>
      </div>
      </div>
    </footer>
  );
}
