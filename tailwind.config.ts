import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      opacity: Object.fromEntries(
        Array.from({ length: 101 }, (_, index) => [index, String(index / 100)]),
      ),
      colors: {
        olive: "#556B2F",
        army: "#3A4D27",
        forest: "#142B1E",
        ink: "#101410",
        steel: "#737B70",
        paper: "#F4F6F2",
      },
      fontFamily: {
        display: ["var(--font-display)", "Oswald", "Impact", "sans-serif"],
        sans: ["var(--font-body)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-label)", "Rajdhani", "ui-monospace", "monospace"],
        hindi: ["var(--font-hindi)", "Noto Sans Devanagari", "sans-serif"],
      },
      letterSpacing: {
        widest: "0.18em",
        mega: "0.32em",
      },
      maxWidth: {
        shell: "1240px",
      },
      boxShadow: {
        plaque: "0 30px 60px -32px rgba(20, 43, 30, 0.45)",
        lift: "0 22px 44px -26px rgba(16, 20, 16, 0.55)",
      },
      transitionTimingFunction: {
        tactical: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "sweep": {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        "scanline": {
          "0%, 100%": { opacity: "0.15" },
          "50%": { opacity: "0.4" },
        },
        "drift": {
          "0%, 100%": { transform: "translate3d(0,0,0)" },
          "50%": { transform: "translate3d(0,-10px,0)" },
        },
        "ticker": {
          "0%": { transform: "translate3d(0,0,0)" },
          "100%": { transform: "translate3d(-50%,0,0)" },
        },
      },
      animation: {
        sweep: "sweep 2.6s cubic-bezier(0.22,1,0.36,1) infinite",
        scanline: "scanline 4s ease-in-out infinite",
        drift: "drift 7s ease-in-out infinite",
        ticker: "ticker 75s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
