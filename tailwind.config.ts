import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#2F9E41",
          dark: "#1E6B2B",
          light: "#F0FDF4",
          border: "#86EFAC",
        },
        alert: {
          DEFAULT: "#CD191E",
          bg: "#FEF2F2",
          border: "#FECACA",
        },
        "amber-if": {
          DEFAULT: "#D97706",
          light: "#FEF3C7",
        },
      },
    },
  },
  plugins: [],
};

export default config;
