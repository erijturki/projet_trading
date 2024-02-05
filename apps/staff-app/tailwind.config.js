const colors = require("tailwindcss/colors");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        md: "1.5rem",
        lg: "4rem",
        xl: "5rem",
        "2xl": "6rem",
      },
    },
    colors: {
      ...colors,

      gray: {
        50: "#f0f2f5",
        100: "#d1d9e1",
        200: "#b2c0cd",
        300: "#93a7b9",
        400: "#748ea5",
        500: "#5a758b",
        600: "#465b6c",
        700: "#32414d",
        800: "#1e272e",
        900: "#0a0d0f",
      },

      blue: {
        50: "#eeeff7",
        100: "#cbcee6",
        200: "#a8add6",
        300: "#868dc6",
        400: "#636cb5",
        500: "#4a529c",
        600: "#394079",
        700: "#292e57",
        800: "#191b34",
        900: "#080911",
      },

      timdeskYellow: "#F79B2F",
      timdeskRed: "#E74A33",
    },
    extend: {
      colors: {
        yellow: {
          tekru: "#F9AE00",
          "tekru-accent": "#F59E0B",
        },
        red: {
          main: "#dc2626",
          strong: "#c90505",
        },
        green: {
          main: "#10B981",
          hover: "#15803D",
        },
        primary: {
          50: "#edf8f0",
          100: "#c9e9d1",
          200: "#a5dab3",
          300: "#80cb94",
          400: "#5cbc76",
          500: "#43a35c",
          600: "#347f48",
          700: "#255a33",
          800: "#16361f",
          900: "#07120a",
        },
      },
    },
  },
  plugins: [require("@tailwindcss/line-clamp")],
};
