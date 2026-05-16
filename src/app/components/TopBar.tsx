"use client";

import { useLang } from "./LangContext";

export function TopBar() {
  const { lang, setLang } = useLang();
  return (
    <header className="fixed top-0 left-0 right-0 z-40 backdrop-blur bg-ink/70 border-b border-parchment/10">
      <div className="max-w-[1500px] mx-auto px-5 sm:px-8 h-12 sm:h-14 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <svg viewBox="0 0 32 32" className="w-5 h-5 sm:w-6 sm:h-6 text-gold group-hover:rotate-12 transition-transform duration-500">
            <circle cx="16" cy="16" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="16" cy="16" r="1.8" fill="currentColor" />
            <ellipse cx="16" cy="16" rx="11" ry="3.5" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.55" transform="rotate(30 16 16)" />
            <ellipse cx="16" cy="16" rx="11" ry="3.5" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.55" transform="rotate(-30 16 16)" />
          </svg>
          <span className="font-display font-medium tracking-tight text-sm sm:text-base text-parchment">
            {lang === "zh" ? "最小单元" : "Minimum Units"}
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7 text-[12px] uppercase tracking-[0.18em] text-parchment/70 font-sans">
          <a href="#table" className="hover:text-gold transition-colors">
            {lang === "zh" ? "总表" : "Table"}
          </a>
          <a href="#thesis" className="hover:text-gold transition-colors">
            {lang === "zh" ? "论纲" : "Thesis"}
          </a>
          <a href="#domains" className="hover:text-gold transition-colors">
            {lang === "zh" ? "九个领域" : "Domains"}
          </a>
          <a href="#patterns" className="hover:text-gold transition-colors">
            {lang === "zh" ? "规律" : "Patterns"}
          </a>
        </nav>

        <div className="flex items-center gap-1 text-[12px] font-mono">
          <button
            onClick={() => setLang("en")}
            className={`px-2 py-1 rounded transition-colors ${
              lang === "en" ? "text-gold" : "text-parchment/40 hover:text-parchment/80"
            }`}
          >
            EN
          </button>
          <span className="text-parchment/20">·</span>
          <button
            onClick={() => setLang("zh")}
            className={`px-2 py-1 rounded transition-colors ${
              lang === "zh" ? "text-gold" : "text-parchment/40 hover:text-parchment/80"
            }`}
          >
            中文
          </button>
        </div>
      </div>
    </header>
  );
}
