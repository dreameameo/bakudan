/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],

  theme: {
    extend: {
      colors: {
        bakudan: {
          primary: "#7C5CFC",
          dark: "#11121A",
          surface: "#1A1B26",
          muted: "#9293A5"
        }
      }
    }
  },

  plugins: []
};