/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        cream: "#FFF8F0",
        pearl: "#F5F0EB",
        pink: {
          soft: "#FFD6E0",
          DEFAULT: "#FF8FAB",
          deep: "#FB6F92",
        },
        lavender: {
          DEFAULT: "#D4A5FF",
          deep: "#B388FF",
        },
        gold: {
          DEFAULT: "#FFD700",
          warm: "#F5C563",
        },
        night: {
          DEFAULT: "#0A0A1A",
          deep: "#050510",
        },
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        cursive: ["var(--font-dancing)", "cursive"],
      },
    },
  },
  plugins: [],
};
