import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
    },
    extend: {
      colors: {
        ink: {
          950: "#040406",
          900: "#08080d",
          850: "#0c0c14",
          800: "#111119",
          700: "#191924",
          600: "#242433",
          500: "#33334a",
        },
        brand: {
          50: "#f5f1ff",
          100: "#ebe3ff",
          200: "#d3c2ff",
          300: "#b394ff",
          400: "#9a6dff",
          500: "#8347ff",
          600: "#7226f0",
          700: "#5f19cc",
          800: "#4d17a3",
          900: "#3f1782",
          950: "#26094f",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-space)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 60px -12px rgba(131, 71, 255, 0.55)",
        "glow-sm": "0 0 30px -8px rgba(131, 71, 255, 0.45)",
        card: "0 1px 0 0 rgba(255,255,255,0.06) inset, 0 20px 50px -20px rgba(0,0,0,0.6)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(60% 60% at 50% 0%, rgba(131,71,255,0.18) 0%, rgba(4,4,6,0) 70%)",
      },
      backgroundSize: {
        grid: "44px 44px",
      },
      animation: {
        "spin-slow": "spin 18s linear infinite",
        "spin-slower": "spin 34s linear infinite",
        float: "float 6s ease-in-out infinite",
        "float-delay": "float 7s ease-in-out 1.5s infinite",
        marquee: "marquee 28s linear infinite",
        "pulse-slow": "pulse 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
    },
  },
  plugins: [],
};

export default config;
