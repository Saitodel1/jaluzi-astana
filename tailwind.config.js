/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        green: {
          950: "#0d2b18",
          900: "#1a4d2e",
          700: "#2d6a4f",
          500: "#52936e",
          100: "#d4f0e0",
          50:  "#f5f7f2",
        },
        gold: {
          500: "#f0a500",
          600: "#d4920a",
        },
      },
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
      },
      keyframes: {
        "slat-open": {
          "0%":   { transform: "scaleY(1)" },
          "100%": { transform: "scaleY(0)" },
        },
        "roll-up": {
          "0%":   { height: "100%" },
          "100%": { height: "0%" },
        },
      },
      animation: {
        "slat-open": "slat-open 0.5s ease forwards",
        "roll-up":   "roll-up 0.9s cubic-bezier(0.4,0,0.2,1) forwards",
      },
    },
  },
  plugins: [],
};
