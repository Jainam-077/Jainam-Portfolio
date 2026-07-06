import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#05060d",
          900: "#0a0c18",
          850: "#0d0f1e",
          800: "#111324",
          700: "#171a2e",
        },
        accent: {
          400: "#8b93f8",
          500: "#7c6bf0",
          600: "#6952e8",
          violet: "#a78bfa",
          cyan: "#5ee7e0",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(60% 60% at 70% 30%, rgba(124,107,240,0.25) 0%, rgba(5,6,13,0) 70%)",
        "grid-fade":
          "linear-gradient(180deg, rgba(5,6,13,0) 0%, #05060d 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
