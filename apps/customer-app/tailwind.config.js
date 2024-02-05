const theme = require("tailwindcss/defaultTheme");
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
    extend: {
      colors: {
        yellow: {
          tekru: "#F9AE00",
          "tekru-accent": "#F59E0B",
        },
        blue: {
          timsoft: "#185EA4",
        },
        red: {
          main: "#dc2626",
          strong: "#c90505",
        },
        green: {
          main: "#10B981",
          hover: "#15803D",
        },
        orange: {
          timsoft: "#f79b2f",
        },
      },
    },
  },
  plugins: [require("@tailwindcss/line-clamp")],
};
