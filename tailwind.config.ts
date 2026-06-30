import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-cairo)", "sans-serif"],
      },
      colors: {
        navy: {
          50: "#eef1f8",
          100: "#d6deef",
          200: "#aebcdf",
          300: "#7e93c9",
          400: "#4f69ab",
          500: "#314a87",
          600: "#23386d",
          700: "#1a2c57",
          800: "#13204199",
          850: "#101b38",
          900: "#0b1326",
          950: "#070d1a",
        },
        gold: {
          50: "#fdf8e9",
          100: "#faecc0",
          200: "#f5d885",
          300: "#f0c14d",
          400: "#ecae2c",
          500: "#dd9818",
          600: "#bb7813",
          700: "#945913",
          800: "#7a4717",
          900: "#673c18",
        },
      },
      backgroundImage: {
        "navy-gradient": "linear-gradient(135deg, #0b1326 0%, #1a2c57 55%, #23386d 100%)",
        "gold-gradient": "linear-gradient(135deg, #f0c14d 0%, #dd9818 100%)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      boxShadow: {
        card: "0 10px 30px -10px rgba(11,19,38,0.25)",
        glow: "0 0 0 1px rgba(240,193,77,0.4), 0 8px 24px -8px rgba(240,193,77,0.35)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;
