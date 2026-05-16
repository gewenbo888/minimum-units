import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#08080c",
        parchment: "#f4ecd8",
        cream: "#e8dfc7",
        rust: "#c2410c",
        gold: "#d4a017",
        copper: "#b87333",
        bone: "#cbc4ac",
        rule: "#2a2a30",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        zh: ["var(--font-zh)", "var(--font-display)", "serif"],
      },
      keyframes: {
        pulse_slow: {
          "0%, 100%": { opacity: "0.7" },
          "50%": { opacity: "1" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(2px,-2px)" },
        },
      },
      animation: {
        pulse_slow: "pulse_slow 4s ease-in-out infinite",
        drift: "drift 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
