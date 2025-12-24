import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fdf6f0",
          100: "#f7e2cd",
          200: "#f0caa2",
          300: "#e9b178",
          400: "#e49958",
          500: "#d37836",
          600: "#b05828",
          700: "#8b3b1d",
          800: "#602515",
          900: "#32110b"
        }
      }
    }
  },
  plugins: []
};

export default config;
