"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site, telHref } from "@/lib/site";

const items = [
  { href: "/services", label: "Services" },
  { href: "/compounding", label: "Compounding" },
  { href: "/contact", label: "Contact Us" },
  { href: "/transfer", label: "Transfer" },
  { href: "/refill", label: "Refill" },
  { href: "/blog", label: "Blog" },
];

function Chevron({ up }: { up: boolean }) {
  return (
    <svg viewBox="0 0 12 8" aria-hidden className={`w-[10px] transition-transform duration-300 ${up ? "rotate-180" : ""}`}>
      <path d="m1 1.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth={2} />
    </svg>
  );
}

const Phone = () => (
  <svg viewBox="0 0 24 24" aria-hidden className="size-[18px]"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" /></svg>
);

/** A dark capsule floating over the top of every page; on small screens its menu fills the screen. */
export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [about, setAbout] = useState(false);
  const header = useRef<HTMLElement>(null);

  const close = () => {
    setMenu(false);
    setAbout(false);
  };

  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = menu ? "hidden" : "";
    const wide = matchMedia("(min-width: 64rem)");
    wide.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      wide.removeEventListener("change", close);
    };
  }, [menu]);

  const item = "flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full transition-colors duration-300 lg:px-[clamp(10px,1.1vw,18px)] lg:py-2.5 lg:text-[15px] lg:hover:bg-white/10 lg:aria-[current=page]:bg-white lg:aria-[current=page]:text-deep";

  return (
    <header
      ref={header}
      style={{ viewTransitionName: "site-header" }}
      className="on-dark fixed inset-x-3 top-3 z-50 text-white lg:inset-x-6 lg:top-4"
      onKeyDown={(e) => e.key === "Escape" && close()}
    >
      <div className="relative z-1 mx-auto flex h-16 max-w-[1480px] items-center justify-between gap-4 rounded-full border border-white/10 bg-deep/88 pr-2 pl-6 shadow-[0_20px_50px_-20px_rgb(0_0_0/0.55)] backdrop-blur-xl lg:h-[72px] lg:pl-7">
        <Link href="/" onClick={close} className="shrink-0">
          <Image src="/logo-white.png" alt="Texas Road Pharmacy, home" width={423} height={235} preload className="h-[42px] w-auto lg:h-[50px]" />
        </Link>

        <nav
          id="main-nav"
          aria-label="Main"
          className={`${menu ? "max-lg:visible max-lg:opacity-100 max-lg:[clip-path:circle(150%_at_calc(100%-44px)_44px)]" : "max-lg:invisible max-lg:opacity-0 max-lg:[clip-path:circle(0%_at_calc(100%-44px)_44px)]"} max-lg:fixed max-lg:-inset-3 max-lg:-z-1 max-lg:flex max-lg:h-dvh max-lg:flex-col max-lg:justify-center max-lg:gap-1 max-lg:overflow-y-auto max-lg:bg-deep max-lg:px-8 max-lg:pt-24 max-lg:font-display max-lg:text-[clamp(1.9rem,5.4vh,2.9rem)] max-lg:leading-tight max-lg:font-semibold max-lg:tracking-[-0.03em] max-lg:transition-[clip-path,visibility,opacity] max-lg:duration-700 max-lg:ease-swift lg:flex lg:items-center lg:gap-0.5`}
        >
          <div className="relative" onPointerEnter={(e) => e.pointerType === "mouse" && !menu && setAbout(true)} onPointerLeave={(e) => e.pointerType === "mouse" && !menu && setAbout(false)}>
            <button type="button" aria-expanded={about} aria-controls="about-menu" onClick={(e) => setAbout(e.detail === 0 || menu ? !about : true)} className={`${item} max-lg:py-1.5`}>
              About Us <Chevron up={about} />
            </button>
            <div id="about-menu" hidden={!about} className="lg:absolute lg:top-full lg:left-0 lg:pt-3">
              <Link href="/testimonials" onClick={close} aria-current={path === "/testimonials" ? "page" : undefined} className="block py-1.5 text-gold max-lg:pl-5 max-lg:text-[0.7em] lg:animate-[rise_.4s_var(--ease-out-soft)] lg:rounded-2xl lg:border lg:border-white/10 lg:bg-deep lg:px-6 lg:py-4 lg:text-[15px] lg:whitespace-nowrap lg:text-white lg:shadow-[0_24px_50px_-20px_rgb(0_0_0/0.6)] lg:hover:text-gold">
                Testimonials
              </Link>
            </div>
          </div>
          {items.map((l) => (
            <Link key={l.href} href={l.href} onClick={close} aria-current={path === l.href ? "page" : undefined} className={`${item} max-lg:py-1.5 max-lg:aria-[current=page]:text-gold`}>{l.label}</Link>
          ))}
          <a href={telHref} className="mt-10 flex items-center gap-3 font-sans text-[18px] font-semibold tracking-normal text-gold lg:hidden"><Phone />{site.phone}</a>
        </nav>

        <div className="flex items-center gap-2">
          <a href={telHref} className="flex h-12 items-center gap-2.5 rounded-full bg-gold px-5 text-[15px] font-semibold text-deep transition-colors duration-300 hover:bg-white max-sm:hidden lg:h-14 lg:px-6"><Phone /><span>{site.phone}</span></a>
          <button type="button" aria-expanded={menu} aria-controls="main-nav" aria-label={menu ? "Close menu" : "Open menu"} onClick={() => setMenu(!menu)} className="flex size-12 cursor-pointer items-center justify-center rounded-full bg-white text-deep lg:hidden">
            <span aria-hidden className="relative block h-2.5 w-5"><span className={`absolute inset-x-0 top-0 h-[1.5px] bg-current transition-[top,rotate] duration-400 ${menu ? "top-[4px]! rotate-45" : ""}`} /><span className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-current transition-[bottom,rotate] duration-400 ${menu ? "bottom-[4.5px]! -rotate-45" : ""}`} /></span>
          </button>
        </div>
      </div>
    </header>
  );
}
