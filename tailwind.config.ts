import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
    "./services/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"]
      },
      colors: {
        canvas: "#071412",
        panel: "#0f1f1b",
        panelSoft: "#142924",
        line: "#213b34",
        text: "#e7f2ee",
        muted: "#99b3ac",
        accent: "#54d0aa",
        accentSoft: "#1f6d59",
        glow: "#153d33"
      },
      boxShadow: {
        card: "0 24px 60px rgba(0, 0, 0, 0.28)"
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top, rgba(84, 208, 170, 0.18), transparent 42%)"
      },
      borderRadius: {
        xl2: "1.25rem"
      }
    }
  },
  plugins: []
};

export default config;
