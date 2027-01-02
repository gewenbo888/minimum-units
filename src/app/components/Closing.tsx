"use client";

import { useLang } from "./LangContext";

export function Closing() {
  const { t, lang } = useLang();
  return (
    <section className="relative py-28 sm:py-40 border-t border-parchment/10 bg-gradient-to-b from-ink to-[#04040a]">
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-2 md:col-start-2">
            <span className="font-mono text-[11px] text-gold tracking-[0.22em] uppercase">§ 05</span>
          </div>
          <div className="md:col-span-8 max-w-[60ch]">
            <h2 className="font-display italic text-3xl sm:text-5xl md:text-6xl text-parchment leading-tight tracking-tight">
              {t({
                en: "If the smallest unit of trade is a container, then the smallest unit of spacetime is…",
                zh: "若贸易的最小单元是集装箱，那么时空的最小单元，是 ——",
              })}
            </h2>
            <p className="mt-6 text-[16px] sm:text-[18px] text-parchment/75 leading-relaxed">
              {t({
                en: "The question that opens this table never closes. Every century chooses one more row to fill in. The atomism of matter took 2,400 years. The atomism of biology took 50. The atomism of culture is happening this decade. The atomism of spacetime may take us a millennium — or it may arrive next Tuesday.",
                zh: "打开这张表的那个问题，永远不会被合上。每一个世纪，都会再填上一行。物质的原子化用了 2400 年。生物的原子化用了 50 年。文化的原子化，发生在我们这十年。时空的原子化，也许要一千年 —— 也许就在下周二。",
              })}
            </p>
            <p className="mt-6 text-[15px] text-parchment/55 leading-relaxed">
              {t({
                en: "Until then: every domain you care about has an atom waiting to be discovered, measured, and rearranged. The most ambitious careers of the next century will be spent on those discoveries.",
                zh: "在那之前 —— 你关心的每一个领域，都有一个等待被发现、被度量、被重新排列的原子。下个世纪最具野心的事业，将花费在这些发现之上。",
              })}
            </p>
            <p className="mt-10 font-mono text-[11px] tracking-[0.22em] uppercase text-gold">
              {t({ en: "↗ Pick a row. Master it.", zh: "↗ 挑一行，掌握它。" })}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { lang } = useLang();
  return (
    <footer className="border-t border-parchment/10 py-12">
        <div id="psyverse-sovereign-funnel" className="mx-auto max-w-5xl px-4 md:px-8 py-8 border-t border-current/15 text-left">
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-70 mb-2">
            {lang === "zh" ? "主权架构 · 零抽成直结收银台" : "SOVEREIGN STACK · ZERO-FEE DIRECT CHECKOUT"}
          </div>
          <h3 className="text-lg md:text-2xl font-semibold mb-2">
            {lang === "zh" ? "别再让 12% 平台抽成吞噬你的现金流" : "Stop Losing $400+/mo on 12% Platform Fees"}
          </h3>
          <p className="text-xs md:text-sm opacity-80 max-w-3xl mb-4 leading-relaxed">
            {lang === "zh" ? "经过 30 天 180 轮实测 136 款在线工具，但是闭源工具依然锁死利润，所以第 1 步是把收银台收归自有：我们打包交付 136 个 MCP/x402 接口、134 套自托管源码包（$59 对比 $2,746，立省 $2,687）与 18 万字《现实主权》数字版（¥99 / $29），利润 100% 归你。" : "After 30 days testing 136 live tools across 180 runs, however, step 1 is owning checkout: we open-sourced all 136 MCP/x402 APIs and bundled 134 self-hosted kits ($59 vs $2,746, save $2,687) plus the 180k-word Reality Sovereignty Digital OS ($29), so 100% margin stays yours."}
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-3">
            <a href="https://psyverse.fun/pay?src=minimum-units&sku=master" target="_blank" rel="noopener noreferrer" className="block rounded-xl p-4 border border-current/25 hover:opacity-90 transition-opacity">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-65">{lang === "zh" ? "旗舰著作 · ¥99 / $29" : "FLAGSHIP TREATISE · $29 / ¥99"}</div>
              <div className="text-sm md:text-base font-semibold mt-1">{lang === "zh" ? "《现实主权》五卷本数字自贩机 →" : "Reality Sovereignty Digital Edition →"}</div>
            </a>
            <a href="https://psyverse.fun/pay?src=minimum-units&sku=sovereign-ai#arsenal" target="_blank" rel="noopener noreferrer" className="block rounded-xl p-4 border border-current/25 hover:opacity-90 transition-opacity">
              <div className="font-mono text-[10px] uppercase tracking-wider opacity-65">{lang === "zh" ? "生产源码合辑 · $59 对比 $2,746（省 $2,687）" : "PRODUCTION BUNDLE · $59 VS $2,746 (SAVE $2,687)"}</div>
              <div className="text-sm md:text-base font-semibold mt-1">{lang === "zh" ? "Sovereign AI Hub（136 工具 · 134 源码包）→" : "Sovereign AI Hub (136 Tools · 134 Kits) →"}</div>
            </a>
          </div>
          <div className="flex flex-wrap gap-5 font-mono text-xs opacity-75">
            <a href="https://sovereign-ai.psyverse.fun/?src=minimum-units" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{lang === "zh" ? "136 款在线 MCP/x402 工具 ↗" : "136 Live MCP/x402 Tools ↗"}</a>
            <a href="https://ai-for-money.psyverse.fun/?src=minimum-units" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{lang === "zh" ? "AI 搞钱实战配方库 ↗" : "AI for Money Playbooks ↗"}</a>
            <a href="https://sovereign-ai.psyverse.fun/?src=minimum-units&tier=starter#bundle-checkout" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">⚡ $9 Top-5 Starter Pack ↗</a>
            <a href="https://psyverse.fun/payment?src=minimum-units" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">{lang === "zh" ? "官方收款通道（微信 · 支付宝 · USDC · PayPal）↗" : "Official Settlement (WeChat · Alipay · USDC · PayPal) ↗"}</a>
          </div>
        </div>

      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6 text-[12px] font-mono tracking-[0.16em] uppercase text-parchment/50">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 32 32" className="w-5 h-5 text-gold">
            <circle cx="16" cy="16" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="16" cy="16" r="1.8" fill="currentColor" />
          </svg>
          <span>Minimum Units · {lang === "zh" ? "最小单元" : "The Atomism of Everything"}</span>
        </div>
        <div className="flex flex-wrap gap-6">
          <a href="https://psyverse.fun" target="_blank" className="hover:text-gold transition-colors">
            ↗ Psyverse
          </a>
          <a href="https://psyverse.fun/atlas.html" target="_blank" className="hover:text-gold transition-colors">
            ↗ Atlas
          </a>
          <a href="https://github.com/gewenbo888/minimum-units" target="_blank" className="hover:text-gold transition-colors">
            ↗ Source
          </a>
        </div>
        <div className="text-parchment/35">
          {lang === "zh" ? "由 Gewenbo 编纂" : "Curated by Gewenbo"}
        </div>
      </div>
    </footer>
  );
}
