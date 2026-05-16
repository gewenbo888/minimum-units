"use client";

import { useState } from "react";
import { useLang } from "./LangContext";
import { DOMAINS } from "@/lib/content";

export function UnitsTable() {
  const { t, lang } = useLang();
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="table" className="relative py-24 sm:py-32 border-t border-parchment/10">
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8">
        <SectionHeader
          num="01"
          eyebrow={{ en: "The Periodic Table of Civilization", zh: "文明的元素周期表" }}
          title={{ en: "Nine domains, nine atoms.", zh: "九个领域，九个原子。" }}
          body={{
            en: "Every column is a civilizational layer. Every row asks the same questions: what is its smallest unit in nature, what is its smallest unit a human can wield, and what is the technology that bridges the two.",
            zh: "每一列，是一种文明层。每一行问同样的问题：它在自然中的最小单元是什么、人类能掌握的最小单元是什么、又有什么技术，能把这两个单元之间架起一座桥。",
          }}
        />

        <div className="mt-12 sm:mt-16 -mx-5 sm:mx-0 overflow-x-auto">
          <table className="min-w-[900px] w-full text-left font-sans border-collapse">
            <thead>
              <tr className="border-y border-gold/40 text-gold">
                <th className="py-4 px-4 sm:px-5 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase font-medium w-[14%]">
                  {lang === "zh" ? "领域" : "Domain"}
                </th>
                <th className="py-4 px-4 sm:px-5 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase font-medium w-[15%]">
                  {lang === "zh" ? "自然单元" : "Natural Unit"}
                </th>
                <th className="py-4 px-4 sm:px-5 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase font-medium w-[18%]">
                  {lang === "zh" ? "人类操纵单元" : "Human Unit"}
                </th>
                <th className="py-4 px-4 sm:px-5 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase font-medium w-[22%]">
                  {lang === "zh" ? "生成 / 处理技术" : "Generation / Mfg Tech"}
                </th>
                <th className="py-4 px-4 sm:px-5 font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase font-medium">
                  {lang === "zh" ? "应用领域" : "Applications"}
                </th>
              </tr>
            </thead>
            <tbody>
              {DOMAINS.map((d, i) => (
                <tr
                  key={d.id}
                  className={`group border-b border-parchment/10 cell-hover ${
                    active === d.id ? "bg-parchment/[0.04]" : ""
                  }`}
                  onMouseEnter={() => setActive(d.id)}
                  onMouseLeave={() => setActive(null)}
                >
                  <td className="py-5 px-4 sm:px-5 align-top">
                    <a href={`#${d.id}`} className="flex items-start gap-3">
                      <span
                        className="text-xl sm:text-2xl leading-none mt-0.5 transition-transform group-hover:scale-110"
                        style={{ color: d.color }}
                      >
                        {d.symbol}
                      </span>
                      <span>
                        <span className="block font-display text-lg sm:text-xl font-medium text-parchment tracking-tight">
                          {t(d.name)}
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-parchment/40">
                          {d.index}
                        </span>
                      </span>
                    </a>
                  </td>
                  <td className="py-5 px-4 sm:px-5 align-top text-parchment/90 text-[14px] sm:text-[15px]">
                    {t(d.natural)}
                  </td>
                  <td className="py-5 px-4 sm:px-5 align-top text-[14px] sm:text-[15px]">
                    <span className="font-medium text-parchment">{t(d.human)}</span>
                  </td>
                  <td className="py-5 px-4 sm:px-5 align-top text-parchment/85 text-[14px] sm:text-[15px]">
                    {t(d.tech)}
                  </td>
                  <td className="py-5 px-4 sm:px-5 align-top text-parchment/70 text-[13px] sm:text-[14px]">
                    {t(d.applications)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-parchment/45 font-mono text-[11px] tracking-[0.14em] uppercase">
          {lang === "zh" ? "↑ 点击任一行，跳至深度长文" : "↑ Click any row to jump to its long-read"}
        </p>
      </div>
    </section>
  );
}

function SectionHeader({
  num,
  eyebrow,
  title,
  body,
}: {
  num: string;
  eyebrow: { en: string; zh: string };
  title: { en: string; zh: string };
  body: { en: string; zh: string };
}) {
  const { t } = useLang();
  return (
    <div className="grid md:grid-cols-12 gap-6 md:gap-12">
      <div className="md:col-span-3">
        <div className="flex items-center gap-2 mb-3">
          <span className="font-mono text-[11px] text-gold tracking-[0.22em] uppercase">§ {num}</span>
        </div>
        <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-parchment/55">
          {t(eyebrow)}
        </p>
      </div>
      <div className="md:col-span-9 max-w-[60ch]">
        <h2 className="font-display text-3xl sm:text-5xl md:text-6xl leading-[1.02] tracking-tight text-parchment">
          {t(title)}
        </h2>
        <p className="mt-5 sm:mt-6 text-[16px] sm:text-[18px] text-parchment/75 leading-relaxed">
          {t(body)}
        </p>
      </div>
    </div>
  );
}
