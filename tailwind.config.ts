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
        ink: "var(--color-ink)",
        paper: "var(--color-paper)",
        signal: {
          DEFAULT: "var(--color-signal)",
          hover: "var(--color-signal-hover)",
        },
        stone: "var(--color-stone)",
        mist: "var(--color-mist)",
        slate: "var(--color-slate)",
        success: "var(--color-success)",
        error: "var(--color-error)",
        background: "var(--color-background)",
        foreground: "var(--color-foreground)",
        muted: "var(--color-muted)",
        border: "var(--color-border)",
        surface: "var(--color-surface)",
        accent: "var(--color-accent)",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      fontSize: {
        display: [
          "var(--text-display-size)",
          {
            lineHeight: "var(--text-display-lh)",
            letterSpacing: "var(--text-display-ls)",
          },
        ],
        h1: [
          "var(--text-h1-size)",
          {
            lineHeight: "var(--text-h1-lh)",
            letterSpacing: "var(--text-h1-ls)",
          },
        ],
        h2: [
          "var(--text-h2-size)",
          {
            lineHeight: "var(--text-h2-lh)",
            letterSpacing: "var(--text-h2-ls)",
          },
        ],
        h3: [
          "var(--text-h3-size)",
          {
            lineHeight: "var(--text-h3-lh)",
            letterSpacing: "var(--text-h3-ls)",
          },
        ],
        "body-lg": [
          "var(--text-body-lg-size)",
          {
            lineHeight: "var(--text-body-lg-lh)",
            letterSpacing: "var(--text-body-lg-ls)",
          },
        ],
        body: [
          "var(--text-body-size)",
          {
            lineHeight: "var(--text-body-lh)",
            letterSpacing: "var(--text-body-ls)",
          },
        ],
        "body-sm": [
          "var(--text-body-sm-size)",
          {
            lineHeight: "var(--text-body-sm-lh)",
            letterSpacing: "var(--text-body-sm-ls)",
          },
        ],
        caption: [
          "var(--text-caption-size)",
          {
            lineHeight: "var(--text-caption-lh)",
            letterSpacing: "var(--text-caption-ls)",
          },
        ],
        mono: [
          "var(--text-mono-size)",
          {
            lineHeight: "var(--text-mono-lh)",
            letterSpacing: "var(--text-mono-ls)",
          },
        ],
      },
      spacing: {
        1: "var(--space-1)",
        2: "var(--space-2)",
        3: "var(--space-3)",
        4: "var(--space-4)",
        6: "var(--space-6)",
        8: "var(--space-8)",
        12: "var(--space-12)",
        16: "var(--space-16)",
        24: "var(--space-24)",
      },
      maxWidth: {
        prose: "var(--width-prose)",
        wide: "var(--width-wide)",
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
      },
      boxShadow: {
        subtle: "var(--shadow-subtle)",
      },
    },
  },
  plugins: [],
};

export default config;
