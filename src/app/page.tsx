import { DOMAINS } from "@/lib/content";
import { LangProvider } from "./components/LangContext";
import { TopBar } from "./components/TopBar";
import { Hero } from "./components/Hero";
import { UnitsTable } from "./components/UnitsTable";
import { Thesis } from "./components/Thesis";
import { DomainSection } from "./components/DomainSection";
import { Patterns } from "./components/Patterns";
import { Closing, Footer } from "./components/Closing";

export default function Page() {
  return (
    <LangProvider>
      <div className="grain relative">
        <TopBar />
        <main>
          <Hero />
          <UnitsTable />
          <Thesis />

          <section id="domains" className="relative">
            <div className="max-w-[1500px] mx-auto px-5 sm:px-8 py-20 sm:py-28 border-t border-parchment/10">
              <div className="grid md:grid-cols-12 gap-6">
                <div className="md:col-span-3">
                  <span className="font-mono text-[11px] text-gold tracking-[0.22em] uppercase">§ 03</span>
                  <p className="mt-3 font-mono text-[11px] tracking-[0.2em] uppercase text-parchment/55">
                    Nine Atoms · 九个原子
                  </p>
                </div>
                <div className="md:col-span-9 max-w-[62ch]">
                  <h2 className="font-display text-3xl sm:text-5xl md:text-6xl leading-[1.02] tracking-tight text-parchment">
                    Down the column, one domain at a time.
                  </h2>
                </div>
              </div>
            </div>
            {DOMAINS.map((d, i) => (
              <DomainSection key={d.id} d={d} n={i} />
            ))}
          </section>

          <Patterns />
          <Closing />
        </main>
        <Footer />
      </div>
    </LangProvider>
  );
}
