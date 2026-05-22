import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Theme-aware tokens (flip via CSS vars on html.light) — alpha-aware.
        fg:     "rgb(var(--c-fg) / <alpha-value>)",
        canvas: "rgb(var(--c-bg) / <alpha-value>)",
        "revit-orange": "#FF6B35",
        "revit-amber":  "#F59E0B",
        "revit-blue":   "#3B82F6",
        "revit-purple": "#8B5CF6",
        "revit-green":  "#10B981",
        "revit-red":    "#EF4444",
        "bg-deep":      "#050508",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      animation: {
        "float-slow":   "float 15s ease-in-out infinite",
        "float-medium": "float 10s ease-in-out infinite reverse",
        "pulse-slow":   "pulse 6s ease-in-out infinite",
        "gradient-x":   "gradientX 8s ease infinite",
        "spin-slow":    "spin 20s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%":       { transform: "translate(30px, -20px) scale(1.05)" },
          "66%":       { transform: "translate(-20px, 15px) scale(0.97)" },
        },
        gradientX: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%":       { backgroundPosition: "100% 50%" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
