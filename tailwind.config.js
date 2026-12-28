/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  darkMode: "class",

  theme: {
    extend: {
      colors: {
        emerald: {
          50: "#f0fdf4",
          100: "#dcfce7",
          400: "#4ade80",
          500: "#85CD5E",
          600: "#72BF44",
          700: "#5ba134",
        },

        navy: {
          800: "#162E35",
          900: "#0F292A",
        },
      },

      fontFamily: {
         sans: ["IBM Plex Sans Arabic", "sans-serif"],
      },
    },
  },

  plugins: [],
};