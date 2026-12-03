import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { navy: { 900: "#0b1f3a", 800: "#102a4c", 700: "#16396a" } },
      fontFamily: { sans: ["'Plus Jakarta Sans'", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
