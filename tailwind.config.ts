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
        aquila: {
          50:  "#f3f5f8",
          100: "#e6ebf1",
          200: "#cbd4df",
          300: "#a3b2c4",
          400: "#7487a0",
          500: "#566b86",
          600: "#3f5573",
          700: "#2e4565",
          800: "#243b5a",
          900: "#1a2c44",
        },
        // «coral» queda como nombre de la paleta de acento, pero ahora es el celeste de la marca
        // (300 = celeste cielo #7FB0E8, 500 = celeste profundo #3F6FB5). Marca «Piso y cielo», 28/11/2026.
        coral: {
          50:  "#eef4fc",
          100: "#dce8f8",
          200: "#bcd3f2",
          300: "#7fb0e8",
          400: "#5a8ed6",
          500: "#3f6fb5",
          600: "#335c99",
          700: "#2a4c80",
          800: "#233f69",
          900: "#1c3354",
        },
      },
      fontFamily: {
        sans: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        display: ["var(--font-raleway)", "system-ui", "sans-serif"],
      },
      animation: {
        "fade-in":     "fadeIn 0.5s ease-out both",
        "slide-up":    "slideUp 0.55s cubic-bezier(0.16,1,0.3,1) both",
        "slide-down":  "slideDown 0.4s cubic-bezier(0.16,1,0.3,1) both",
        "scale-in":    "scaleIn 0.4s cubic-bezier(0.16,1,0.3,1) both",
        "float":       "float 5s ease-in-out infinite",
        "blob":        "blob 8s ease-in-out infinite",
        "blob-slow":   "blob 12s ease-in-out infinite",
        "shimmer":     "shimmer 2.5s linear infinite",
        "pulse-ring":  "pulseRing 2s ease-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        slideDown: {
          "0%":   { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%":   { opacity: "0", transform: "scale(0.92)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px) rotate(0deg)" },
          "33%":      { transform: "translateY(-10px) rotate(1deg)" },
          "66%":      { transform: "translateY(-4px) rotate(-1deg)" },
        },
        blob: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%":      { transform: "translate(20px, -20px) scale(1.08)" },
          "66%":      { transform: "translate(-15px, 10px) scale(0.95)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        pulseRing: {
          "0%":   { transform: "scale(1)",    opacity: "0.6" },
          "70%":  { transform: "scale(1.5)",  opacity: "0" },
          "100%": { transform: "scale(1.5)",  opacity: "0" },
        },
      },
      boxShadow: {
        "card":    "0 4px 24px 0 rgba(36,59,90,0.08), 0 1px 4px 0 rgba(36,59,90,0.04)",
        "card-lg": "0 12px 48px 0 rgba(36,59,90,0.12), 0 2px 8px 0 rgba(36,59,90,0.06)",
        "btn":     "0 4px 16px 0 rgba(36,59,90,0.28)",
        "btn-coral":"0 4px 16px 0 rgba(63,111,181,0.35)",
      },
    },
  },
  plugins: [],
};

export default config;
