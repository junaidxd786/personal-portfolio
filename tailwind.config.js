/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        mainBg: "#05080D",
        sectionBg: "#080C12",
        cardBg: "#0B1018",
        cardSoft: "#0E141D",
        gold: "#F5A623",
        goldHover: "#FFB833",
        textMain: "#F5F5F3",
        textMuted: "#A7ADB8",
        textSoft: "#737B89",
      },
      boxShadow: {
        soft: "0 20px 80px rgba(0,0,0,0.35)",
        goldSoft: "0 16px 60px rgba(245,166,35,0.08)",
      },
      fontFamily: {
        sans: ["Inter", "Satoshi", "Manrope", "Arial", "sans-serif"],
      },
    },
  },
};
