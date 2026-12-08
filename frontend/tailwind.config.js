/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        dark: {
          DEFAULT: "#0b0e0c",
          card: "#151a16",
          border: "#1f1f1f",
          hover: "#1a1a1a",
        },
        accent: {
          DEFAULT: "#b5df8c",
          light: "#cef2ad",
          violet: "#9fcf77",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
