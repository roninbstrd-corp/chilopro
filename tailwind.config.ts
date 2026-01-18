import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#FF6B35",
          dark: "#E5552A",
          light: "#FF8A5B",
        },
        secondary: {
          DEFAULT: "#1A1A1A",
          light: "#2D2D2D",
        },
        accent: {
          DEFAULT: "#FFD93D",
        },
      },
    },
  },
  plugins: [],
};
export default config;
