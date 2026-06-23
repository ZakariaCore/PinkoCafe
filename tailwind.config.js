/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#1a1008",
        surface: "#2c1a0e",
        accent: "#c8922a",
        "accent-light": "#e8b86d",
        cream: "#f5ede0",
        muted: "#9c8165",
      },
      fontFamily: {
        display: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}

