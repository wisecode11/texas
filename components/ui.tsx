import Link from "next/link";

const kinds = {
  navy: "[--face:var(--color-deep)] [--ink:#fff] [--sweep:var(--color-gold)] [--ink-on:var(--color-deep)]",
  gold: "[--face:var(--color-gold)] [--ink:var(--color-deep)] [--sweep:#fff] [--ink-on:var(--color-deep)]",
  line: "border-current! [--face:transparent] [--ink:currentColor] [--sweep:var(--color-gold)] [--ink-on:var(--color-deep)]",
};

export function Arrow({ className = "" }: { className?: string }) {
  return <svg viewBox="0 0 24 24" aria-hidden className={`arrow ${className}`}><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" /></svg>;
}

export function Stars({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 24" aria-hidden className={className}>
      {[0, 24, 48, 72, 96].map((x) => <path key={x} transform={`translate(${x})`} fill="#e6ae3c" d="m12 2.5 2.9 6.2 6.600.8-4.900 4.700 1.300 6.800L12 17.700 6.100 21l1.300-6.800L2.500 9.500l6.600-.8z" />)}
    </svg>
  );
}

/** A link whose address may not be known yet: without one, it shows as plain text. */
export function MaybeLink({ href, className, label, children }: { href: string; className?: string; label?: string; children: React.ReactNode }) {
  if (!href) return <span className={className} role={label ? "img" : undefined} aria-label={label}>{children}</span>;
  if (href.startsWith("/")) return <Link href={href} className={className} aria-label={label}>{children}</Link>;
  return <a href={href} className={className} aria-label={label}>{children}</a>;
}

/** A button. Without an address it is not drawn as a button, so nothing looks clickable that isn't. */
export function Button({ href, kind = "navy", arrow = true, className = "", children }: { href: string; kind?: keyof typeof kinds; arrow?: boolean; className?: string; children: React.ReactNode }) {
  if (!href) return <span className={`inline-flex min-h-14 items-center font-semibold opacity-70 ${className}`}>{children}</span>;
  return <MaybeLink href={href} className={`btn ${kinds[kind]} ${className}`}>{children}{arrow && <Arrow />}</MaybeLink>;
}

