import type { Metadata } from "next";
import Script from "next/script";
import { Fraunces, Inter, JetBrains_Mono, Noto_Serif_SC } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-display",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const zh = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-zh",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://minimum-units.psyverse.fun"),
  title: "Minimum Units — The Atomism of Everything | 最小单元 · 万物原子论",
  description:
    "Every domain has its atom. A bilingual deep-dive into the minimum units of matter, information, energy, biology, finance, culture, trade, spacetime and image — and the technologies humans use to manipulate them.",
  keywords: [
    "minimum units",
    "atomism",
    "atom",
    "token",
    "gene",
    "meme",
    "photon",
    "container",
    "Planck length",
    "pixel",
    "triangle",
    "原子论",
    "最小单元",
    "Token",
    "基因",
    "模因",
    "集装箱",
    "纳米机器人",
    "CRISPR",
    "civilizational frameworks",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: {
    canonical: "/",
    languages: { en: "/", "zh-CN": "/", "x-default": "/" },
  },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Minimum Units · 最小单元 — The Atomism of Everything" }],
    title: "Minimum Units — The Atomism of Everything",
    description:
      "Atom, token, gene, meme, photon, container. Every domain has its smallest unit — and civilizations advance by mastering them. Bilingual EN · 中文.",
    url: "https://minimum-units.psyverse.fun/",
    siteName: "Psyverse",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Minimum Units — The Atomism of Everything",
    description:
      "Atom, token, gene, meme, photon, container. Every domain has its atom. Bilingual deep-dive.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#08080c" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable} ${zh.variable}`}>
      <body className="bg-ink text-parchment antialiased selection:bg-gold/30 selection:text-parchment">
        {children}
        <Script
          src="https://analytics-dashboard-two-blue.vercel.app/tracker.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
