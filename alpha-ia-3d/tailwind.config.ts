import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#050505", 900: "#0a0a0b", 800: "#101011", 700: "#17171a", 600: "#202024" },
        gold: { 50: "#fbf6ea", 100: "#f3e6c4", 200: "#e9d199", 300: "#ddb96c", 400: "#d4a853", 500: "#b88b3a", 600: "#8f6a2a", 700: "#5f461c" },
        champagne: "#f4f4f2",
        mute: "#8e8e93",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: { site: "1280px" },
    },
  },
  plugins: [],
};
export default config;
