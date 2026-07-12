import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: "#FAFAF7",
          card: "#FFFFFF",
        },
        ink: {
          DEFAULT: "#0A0A0A",
          muted: "#6B6F6A",
          faint: "#B8B7B0",
        },
        night: {
          DEFAULT: "#0A0E0A",
          card: "#111213",
          border: "#1D1F21",
        },
        mist: {
          DEFAULT: "#E8EAE5",
          muted: "#8B8F89",
          faint: "#5C605B",
        },
        signal: {
          DEFAULT: "#047857",
          light: "#34D399",
          soft: "#ECFDF5",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "sans-serif"],
        accent: ["var(--font-accent)", "serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      maxWidth: {
        content: "1280px",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.2" },
        },
        pulseDot: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
      },
      animation: {
        fadeIn: "fadeIn 0.6s ease-out forwards",
        slideUp: "slideUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        blink: "blink 1.1s step-start infinite",
        pulseDot: "pulseDot 2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
