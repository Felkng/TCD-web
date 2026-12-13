import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        canvas: "var(--bg-canvas)",
        surface: "var(--bg-surface)",
        subtle: "var(--bg-subtle)",
        muted: "var(--bg-muted)",
        ink: {
          primary: "var(--text-primary)",
          secondary: "var(--text-secondary)",
          muted: "var(--text-muted)",
          subtle: "var(--text-subtle)",
        },
        line: {
          DEFAULT: "var(--border-default)",
          subtle: "var(--border-subtle)",
          strong: "var(--border-strong)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          dark: "var(--primary-dark)",
          light: "var(--primary-light)",
          border: "var(--primary-border)",
          text: "var(--primary-text)",
          foreground: "var(--primary-foreground)",
        },
        alert: {
          DEFAULT: "var(--alert)",
          bg: "var(--alert-bg)",
          border: "var(--alert-border)",
          text: "var(--alert-text)",
          foreground: "var(--alert-foreground)",
        },
        "amber-if": {
          DEFAULT: "var(--amber)",
          light: "var(--amber-light)",
          border: "var(--amber-border)",
          text: "var(--amber-text)",
        },
        "focus-ring": "var(--focus-ring)",
      },
      boxShadow: {
        card: "var(--shadow-sm)",
        "card-hover": "var(--shadow-md)",
      },
    },
  },
  plugins: [],
};

export default config;
