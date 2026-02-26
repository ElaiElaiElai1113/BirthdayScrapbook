import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#151515",
        paper: "#f5eee2",
        line: "#d8cbb7",
        soft: "#6f6558",
        sand: "#e8dcc8",
        sepia: "#8b6a47",
        roseclay: "#b7826d",
        olivewash: "#74806a",
      },
      fontFamily: {
        serif: ['"Playfair Display"', "serif"],
        sans: ['"Inter"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        page: "0 12px 38px rgba(20,20,20,0.08)",
        scrapbook: "0 14px 32px rgba(44, 30, 18, 0.14), 0 3px 10px rgba(44, 30, 18, 0.08)",
        tape: "0 2px 6px rgba(0,0,0,0.08)",
      },
      backgroundImage: {
        papergrain:
          "linear-gradient(transparent, rgba(0,0,0,0.015)), radial-gradient(circle at 15% 10%, rgba(255,255,255,0.85), transparent 50%), radial-gradient(circle at 85% 90%, rgba(0,0,0,0.02), transparent 40%)",
      },
      letterSpacing: {
        editorial: "0.18em",
      },
      keyframes: {
        hintFloat: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-3px)" },
        },
        fadeLift: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "hint-float": "hintFloat 2.2s ease-in-out infinite",
        "fade-lift": "fadeLift 420ms ease-out both",
      },
    },
  },
  plugins: [],
} satisfies Config;
