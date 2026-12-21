import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0a0e14",
        panel: "#141b24",
        panel2: "#1b242f",
        line: "#283543",
        txt: "#e8eef6",
        mut: "#8da0b8",
        pos: "#34d399",
        neg: "#fb7185",
        brand: "#6e7bff",
        brand2: "#4aa8ff",
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,0.3), 0 8px 24px -12px rgba(0,0,0,0.5)",
        glow: "0 6px 20px -8px rgba(110,123,255,0.55)",
      },
    },
  },
  plugins: [],
};
export default config;
