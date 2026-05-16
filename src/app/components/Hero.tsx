"use client";

import { useLang } from "./LangContext";
import { HERO, DOMAINS } from "@/lib/content";

export function Hero() {
  const { t, lang } = useLang();

  return (
    <section id="top" className="relative min-h-[100svh] flex flex-col justify-between pt-14 sm:pt-16">
      {/* Background orbit glyph */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[140vmin] h-[140vmin] opacity-[0.07]">
          <div className="orbit absolute inset-0">
            <svg viewBox="-200 -200 400 400" className="w-full h-full text-gold">
              <circle r="80" fill="none" stroke="currentColor" strokeWidth="0.4" />
              <circle r="130" fill="none" stroke="currentColor" strokeWidth="0.4" />
              <circle r="180" fill="none" stroke="currentColor" strokeWidth="0.4" />
              <ellipse rx="180" ry="60" fill="none" stroke="currentColor" strokeWidth="0.4" />
              <ellipse rx="60" ry="180" fill="none" stroke="currentColor" strokeWidth="0.4" />
              <ellipse rx="160" ry="80" fill="none" stroke="currentColor" strokeWidth="0.4" transform="rotate(60)" />
              <ellipse rx="160" ry="80" fill="none" stroke="currentColor" strokeWidth="0.4" transform="rotate(-60)" />
            </svg>
          </div>
        </div>
      </div>

      <div className="relative max-w-[1500px] w-full mx-auto px-5 sm:px-8 pt-10 sm:pt-20 flex-1 flex flex-col justify-center">
        <div className="flex items-center gap-3 mb-8 sm:mb-10">
          <div className="h-px w-10 bg-gold/60" />
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-gold/80">
            {lang === "zh" ? "PSYVERSE · 长文 · 双语" : "PSYVERSE · LONG-READ · BILINGUAL"}
          </span>
        </div>

        <h1 className="font-display font-light text-[12vw] sm:text-[8.5vw] md:text-[110px] lg:text-[140px] xl:text-[170px] leading-[0.93] tracking-tight text-parchment max-w-[18ch]">
          <span className="italic font-light">{t(HERO.title)}</span>
        </h1>

        <div className="mt-6 sm:mt-8 flex flex-col gap-6 max-w-[58ch]">
          <p className="font-display italic text-2xl sm:text-3xl md:text-4xl text-bone/95 leading-tight tracking-tight">
            {t(HERO.subtitle)}
          </p>
          <p className="font-sans text-[15px] sm:text-[17px] text-parchment/80 leading-relaxed">
            {t(HERO.lede)}
          </p>

          <div className="flex flex-wrap items-center gap-3 mt-3 font-mono text-[12px] tracking-[0.18em] uppercase">
            <a
              href="#table"
              className="px-4 py-2.5 bg-gold text-ink font-medium hover:bg-parchment transition-colors"
            >
              {t(HERO.cta.primary)} →
            </a>
            <a
              href="#thesis"
              className="px-4 py-2.5 border border-parchment/30 text-parchment hover:border-gold hover:text-gold transition-colors"
            >
              {t(HERO.cta.secondary)}
            </a>
          </div>
        </div>
      </div>

      {/* Domain glyphs row at base of hero */}
      <div className="relative w-full border-t border-parchment/10 mt-12 sm:mt-20">
        <div className="max-w-[1500px] mx-auto px-5 sm:px-8 grid grid-cols-3 sm:grid-cols-9 gap-0">
          {DOMAINS.map((d) => (
            <a
              key={d.id}
              href={`#${d.id}`}
              className="cell-hover flex flex-col items-center justify-center py-4 sm:py-5 border-r last:border-r-0 border-parchment/10 group"
            >
              <span
                className="text-2xl sm:text-3xl mb-1 transition-colors"
                style={{ color: d.color }}
              >
                {d.symbol}
              </span>
              <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.18em] uppercase text-parchment/55 group-hover:text-parchment transition-colors">
                {t(d.name)}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
