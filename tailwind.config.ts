import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          50:  "#f2f7f2",
          100: "#e0ede0",
          200: "#bdd8bd",
          300: "#8fbc8f",
          400: "#5f9b5f",
          500: "#3d7d3d",
          600: "#2e6430",
          700: "#265028",
          800: "#1f401f",
          900: "#19351a",
        },
        beige: {
          50:  "#faf8f4",
          100: "#f4f0e7",
          200: "#e9e0d0",
          300: "#d8cbb5",
          400: "#c3b092",
          500: "#b09878",
          600: "#9c8264",
          700: "#826b52",
          800: "#6a5744",
          900: "#574839",
        },
        charcoal: {
          700: "#2d2d2d",
          800: "#1e1e1e",
          900: "#141414",
        },
      },
      fontFamily: {
        sans: ["var(--font-plus-jakarta)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
