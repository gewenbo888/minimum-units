"use client";

import { useLang } from "./LangContext";
import { PHILOSOPHY } from "@/lib/content";

export function Thesis() {
  const { t, lang } = useLang();
  return (
    <section id="thesis" className="relative py-24 sm:py-32 border-t border-parchment/10 bg-gradient-to-b from-ink to-ink/95">
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-12 gap-6 md:gap-12">
          <div className="md:col-span-3">
            <span className="font-mono text-[11px] text-gold tracking-[0.22em] uppercase">§ 02</span>
            <p className="mt-3 font-mono text-[11px] tracking-[0.2em] uppercase text-parchment/55">
              {lang === "zh" ? "三个乐章" : "Three Movements"}
            </p>
          </div>
          <div className="md:col-span-9 max-w-[62ch]">
            <h2 className="font-display text-3xl sm:text-5xl md:text-6xl leading-[1.02] tracking-tight text-parchment">
              {t(PHILOSOPHY.title)}
            </h2>
            <p className="mt-6 text-[17px] sm:text-[19px] text-parchment/85 leading-relaxed">
              {t(PHILOSOPHY.body)}
            </p>
          </div>
        </div>

        <div className="mt-14 sm:mt-20 grid md:grid-cols-3 gap-px bg-parchment/10">
          {PHILOSOPHY.movements.map((m) => (
            <div key={m.n} className="bg-ink p-7 sm:p-10">
              <div className="flex items-baseline gap-3 mb-5">
                <span className="font-display italic text-5xl sm:text-6xl text-gold/90 leading-none">{m.n}</span>
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-parchment/55">
                  {t({ en: "Movement", zh: "乐章" })}
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-parchment tracking-tight mb-3">
                {t(m.title)}
              </h3>
              <p className="text-[15px] sm:text-base text-parchment/70 leading-relaxed">{t(m.body)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
