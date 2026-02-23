import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ── HempExchanges design system ── */
        gold: "#9E7E3A",
        "gold-hover": "#7D6230",
        "gold-tint": "#F5F0E8",
        "bg-warm": "#FFFDF8",
        linen: "#F5F0E8",
        carbon: "#1C1C1C",
        muted: "#5C5448",
        "warm-border": "#E8E0D0",
        "dark-warm": "#1E1A14",
        "section-light": "#FFFFFF",
        "section-cream": "#FAF7F0",
        "ink-warm": "#1E1B16",
        "cannavibe-green": "#3C5A3E",
        "cannavibe-gold": "#C5A54E",

        /* ── Legacy tokens (used by existing components) ── */
        "cannavibe-white": "#FFFFFF",
        "cannavibe-offwhite": "#F7F9F7",
        "cannavibe-gold-hover": "#b8963f",
        "cannavibe-forest": "#4A6D4C",
        "carbon-black": "#1A1A1A",
        "cool-gray": "#E0E3E0",
        "sage-light": "#A8C5AA",
        "strain-indica": "#3C5A3E",
        "strain-sativa": "#C5A54E",
        "strain-hybrid": "#8B4F6E",
        "strain-thcblend": "#3D6B6B",
        "strain-thcp": "#7B68AE",
      },
      fontFamily: {
        display: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
