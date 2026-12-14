import type { Metadata, Viewport } from "next";
import { Manrope, Marcellus } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { Providers } from "@/components/effects/Providers";
import { LoadingScreen } from "@/components/effects/LoadingScreen";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { MouseGlow } from "@/components/effects/MouseGlow";
import { FloatingActions } from "@/components/effects/FloatingActions";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { site } from "@/lib/site";

const display = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-marcellus", display: "swap" });
const body = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const title = `Premium ${site.product} Supplier | ${site.name}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title, description: site.description, url: `${site.url}/`, locale: "en_US", images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: title }] },
  twitter: { card: "summary_large_image", title, description: site.description, images: [`${site.url}/og.png`] },
  robots: { index: !site.isDraft, follow: !site.isDraft },
};

export const viewport: Viewport = { themeColor: "#090b0a" };

// Runs before first paint: restores the theme and skips the loader on repeat visits.
const boot = `try{var d=document.documentElement;var t=localStorage.getItem("theme");if(t)d.dataset.theme=t;var c=localStorage.getItem("brand");if(c&&c!=="auto")d.style.setProperty("--brand",c);if(sessionStorage.getItem("seen"))d.classList.add("seen");sessionStorage.setItem("seen","1")}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning className={`${display.variable} ${body.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-surface focus:px-5 focus:py-3">
          Skip to content
        </a>
        <Providers>
          <LoadingScreen />
          <ScrollProgress />
          <MouseGlow />
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
          <FloatingActions />
        </Providers>
      </body>
    </html>
  );
}
