import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        sage: {
          50: "#f5f7f2",
          100: "#e7ece0",
          200: "#d4ddc8",
          300: "#bccaaa",
          400: "#9ca981",
          500: "#7f8d64",
          600: "#64704e",
          700: "#4f593d",
          800: "#3f4632",
          900: "#343a2b",
        },
        cream: {
          50: "#fffdf8",
          100: "#f8f2e8",
          200: "#efe4d2",
          300: "#e5d2b8",
        },
        terracotta: {
          50: "#fff5f1",
          100: "#ffe0d6",
          200: "#f6bfa8",
          300: "#ea9372",
          400: "#db7350",
          500: "#be5a39",
        },
        paper: {
          50: "#fffefa",
          100: "#f8f5ed",
          200: "#ebe6dc",
          300: "#d7d0c4",
        },
        ink: {
          900: "#272722",
          700: "#55544d",
          500: "#7c7b73",
          300: "#b7b5ac",
        },
        butter: {
          100: "#fff2c8",
          200: "#f6dd84",
          300: "#edcb54",
        },
      },
      boxShadow: {
        soft: "0 10px 30px -20px rgba(39, 39, 34, 0.35)",
        panel: "0 24px 80px -38px rgba(53, 56, 46, 0.32)",
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "ui-sans-serif", "system-ui"],
        display: ["'Fraunces'", "ui-serif", "Georgia"],
      },
      backgroundImage: {
        "paper-glow":
          "radial-gradient(circle at top, rgba(255,255,255,0.95), rgba(248,245,237,0.85) 35%, rgba(231,236,224,0.55) 100%)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      keyframes: {
        pulseSoft: {
          "0%, 100%": { opacity: "0.75", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.03)" },
        },
      },
      animation: {
        "pulse-soft": "pulseSoft 2.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
