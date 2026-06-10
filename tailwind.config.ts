import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["Newsreader", "Georgia", "serif"],
        body: ["IBM Plex Sans", "system-ui", "sans-serif"],
        mono: ["IBM Plex Mono", "ui-monospace", "monospace"],
      },
      colors: {
        paper: "oklch(96% 0.010 75)",
        "paper-2": "oklch(92% 0.012 75)",
        "paper-3": "oklch(88% 0.010 75)",
        rule: "oklch(82% 0.008 75)",
        neutral: "oklch(56% 0.008 70)",
        muted: "oklch(42% 0.008 65)",
        ink: "oklch(18% 0.012 65)",
        "ink-2": "oklch(28% 0.010 65)",
        accent: "oklch(58% 0.16 72)",
        "accent-ink": "oklch(18% 0.012 65)",
        focus: "oklch(55% 0.19 72)",
        error: "oklch(58% 0.20 25)",
        success: "oklch(55% 0.16 145)",
      },
      spacing: {
        "3xs": "0.125rem",
        "2xs": "0.25rem",
        xs: "0.5rem",
        sm: "0.75rem",
        md: "1rem",
        lg: "1.5rem",
        xl: "2.5rem",
        "2xl": "4rem",
        "3xl": "6rem",
        "4xl": "9rem",
      },
    },
  },
  plugins: [],
};

export default config;
