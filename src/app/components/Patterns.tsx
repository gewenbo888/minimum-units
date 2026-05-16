"use client";

import { useLang } from "./LangContext";
import { PATTERNS } from "@/lib/content";

export function Patterns() {
  const { t, lang } = useLang();
  return (
    <section id="patterns" className="relative py-24 sm:py-32 border-t border-parchment/10">
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-12 gap-6 md:gap-12 mb-12">
          <div className="md:col-span-3">
            <span className="font-mono text-[11px] text-gold tracking-[0.22em] uppercase">§ 04</span>
            <p className="mt-3 font-mono text-[11px] tracking-[0.2em] uppercase text-parchment/55">
              {lang === "zh" ? "横向规律" : "Cross-Domain Patterns"}
            </p>
          </div>
          <div className="md:col-span-9 max-w-[62ch]">
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl leading-[1.02] tracking-tight text-parchment">
              {t(PATTERNS.title)}
            </h2>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-parchment/10">
          {PATTERNS.items.map((p, i) => (
            <div key={i} className="bg-ink p-7 sm:p-10 flex gap-6">
              <span className="font-display italic text-5xl sm:text-6xl text-gold/80 leading-none shrink-0">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-parchment tracking-tight mb-3 leading-tight">
                  {t(p.title)}
                </h3>
                <p className="text-[15px] sm:text-base text-parchment/75 leading-relaxed">
                  {t(p.body)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
