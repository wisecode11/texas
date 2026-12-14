import type { Metadata } from "next";
import { Figtree, Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Intro } from "@/components/intro";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";


const serif = Instrument_Serif({ variable: "--font-instrument", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["500", "600", "700"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Texas Road Pharmacy | Old Bridge, NJ", template: "%s | Texas Road Pharmacy" },
  description: "Your local community and family pharmacy in Old Bridge, NJ. Free delivery, immunizations, compounding and nutritional supplements.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${figtree.variable} ${jakarta.variable} ${serif.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-60 focus:bg-white focus:p-4">Skip to content</a>
        <Intro />
        <SmoothScroll />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
