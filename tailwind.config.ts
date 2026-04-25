import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0b0b0c",
        charcoal: "#161616",
        graphite: "#242424",
        brass: "#c99a4b",
        cream: "#f5f0e6",
        oxblood: "#8f1f2d"
      },
      fontFamily: {
        display: ["var(--font-display)", "Arial", "sans-serif"],
        body: ["var(--font-body)", "Arial", "sans-serif"]
      },
      boxShadow: {
        glow: "0 18px 60px rgba(201, 154, 75, 0.18)"
      }
    }
  },
  plugins: []
};

export default config;
