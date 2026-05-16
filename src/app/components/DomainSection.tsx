"use client";

import { useLang } from "./LangContext";
import type { Domain } from "@/lib/content";

export function DomainSection({ d, n }: { d: Domain; n: number }) {
  const { t, lang } = useLang();
  const reverse = n % 2 === 1;

  return (
    <section
      id={d.id}
      className="relative border-t border-parchment/10 py-20 sm:py-28 scroll-mt-16"
    >
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8">
        {/* Top: section header */}
        <div className="grid md:grid-cols-12 gap-6 md:gap-10 mb-12 sm:mb-16">
          <div className="md:col-span-3 flex md:flex-col gap-4 md:gap-2 items-baseline md:items-start">
            <span
              className="font-display text-7xl sm:text-8xl leading-none -mt-2"
              style={{ color: d.color }}
            >
              {d.symbol}
            </span>
            <div className="flex flex-col">
              <span className="font-mono text-[11px] tracking-[0.22em] uppercase text-gold/80">
                § {d.index}
              </span>
              <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-parchment/40 mt-1">
                {t({ en: "Domain", zh: "领域" })}
              </span>
            </div>
          </div>

          <div className="md:col-span-9">
            <h2 className="font-display text-5xl sm:text-7xl md:text-8xl font-light leading-[0.95] tracking-tight text-parchment">
              {t(d.name)}
            </h2>
            <p className="mt-4 sm:mt-5 font-display italic text-xl sm:text-2xl text-bone/95 leading-snug max-w-[55ch]">
              {t(d.tagline)}
            </p>
          </div>
        </div>

        {/* Spec strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-parchment/10 mb-12 sm:mb-16">
          <Spec label={{ en: "Natural unit", zh: "自然单元" }} value={t(d.natural)} />
          <Spec label={{ en: "Human unit", zh: "人类单元" }} value={t(d.human)} highlight={d.color} />
          <Spec label={{ en: "Scale", zh: "尺度" }} value={t(d.scale)} mono />
          <Spec label={{ en: "Era", zh: "时代" }} value={t(d.era)} />
        </div>

        {/* Long-read body */}
        <div className={`grid md:grid-cols-12 gap-8 md:gap-14 ${reverse ? "" : ""}`}>
          <div className="md:col-span-7 order-2 md:order-1">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-px w-6 bg-gold/60" />
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-gold/80">
                {t({ en: "Thesis", zh: "论点" })}
              </span>
            </div>
            <p className="font-display text-2xl sm:text-3xl text-parchment/95 leading-snug tracking-tight mb-8">
              {t(d.thesis)}
            </p>

            <div className="mb-3 flex items-center gap-2">
              <span className="h-px w-6 bg-gold/60" />
              <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-gold/80">
                {t({ en: "Long Read", zh: "长读" })}
              </span>
            </div>
            <p className="text-[16px] sm:text-[17px] text-parchment/80 leading-[1.7]">{t(d.body)}</p>

            <div className="mt-10 pl-5 sm:pl-6 border-l-2" style={{ borderColor: d.color }}>
              <p className="font-display italic text-xl sm:text-2xl text-parchment/95 leading-snug">
                &ldquo;{t(d.quote.text)}&rdquo;
              </p>
              <p className="mt-3 font-mono text-[11px] tracking-[0.2em] uppercase text-parchment/55">
                — {t(d.quote.author)}
              </p>
            </div>

            <div className="mt-10">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-px w-6 bg-gold/60" />
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-gold/80">
                  {t({ en: "Trajectory", zh: "未来趋势" })}
                </span>
              </div>
              <p className="text-[15px] sm:text-[16px] text-parchment/75 leading-[1.7]">{t(d.future)}</p>
            </div>

            {d.links.length > 0 && (
              <div className="mt-10 hairline pt-6 flex flex-wrap gap-x-5 gap-y-2 text-[12px] font-mono uppercase tracking-[0.16em]">
                {d.links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-parchment/55 hover:text-gold transition-colors"
                  >
                    ↗ {t(l.title)}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Timeline */}
          <div className="md:col-span-5 order-1 md:order-2">
            <div className="md:sticky md:top-20">
              <div className="mb-4 flex items-center gap-2">
                <span className="h-px w-6 bg-gold/60" />
                <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-gold/80">
                  {t({ en: "Historical Evolution", zh: "历史演化" })}
                </span>
              </div>
              <ol className="relative">
                <span
                  className="absolute left-[34px] top-1 bottom-1 w-px"
                  style={{ background: `linear-gradient(to bottom, ${d.color}80, transparent)` }}
                />
                {d.history.map((h, i) => (
                  <li key={i} className="flex items-start gap-4 pb-5 last:pb-0">
                    <span className="font-mono text-[11px] text-parchment/55 w-[55px] shrink-0 pt-0.5 tabular-nums">
                      {h.year}
                    </span>
                    <span
                      className="block w-2 h-2 rounded-full mt-2 shrink-0 ring-2 ring-ink"
                      style={{ background: d.color }}
                    />
                    <span className="text-[14px] sm:text-[15px] text-parchment/80 leading-snug">
                      {lang === "zh" ? h.zh : h.en}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Spec({
  label,
  value,
  mono,
  highlight,
}: {
  label: { en: string; zh: string };
  value: string;
  mono?: boolean;
  highlight?: string;
}) {
  const { t } = useLang();
  return (
    <div className="bg-ink p-5 sm:p-6">
      <p className="font-mono text-[10px] tracking-[0.22em] uppercase text-parchment/45 mb-2">
        {t(label)}
      </p>
      <p
        className={`${mono ? "font-mono text-[13px]" : "font-display text-lg sm:text-xl"} leading-snug`}
        style={{ color: highlight || "#f4ecd8" }}
      >
        {value}
      </p>
    </div>
  );
}
