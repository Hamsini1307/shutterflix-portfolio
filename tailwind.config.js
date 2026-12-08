/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#140d0a",
          surface: "#1a110d",
          card: "#201510",
          red: "#d71920",
          redDark: "#a61117",
          beige: "#d9c3b0",
          beigeMuted: "#9e8978",
        },
      },
      fontFamily: {
        display: ['"Rajdhani"', '"Inter"', "sans-serif"],
        heading: ['"Rajdhani"', '"Inter"', "sans-serif"],
        orbitron: ['"Orbitron"', '"Rajdhani"', "sans-serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      animation: {
        "credits-scroll": "creditsScroll 24s linear infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        creditsScroll: {
          "0%": { transform: "translateY(80%)" },
          "100%": { transform: "translateY(-110%)" },
        },
      },
    },
  },
  plugins: [],
};
