/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.html", "./assets/js/*.js"],
  theme: {
    screens: {
      sm: "576px",
      md: "768px",
      lg: "992px",
      xl: "1200px",
      xxl: "1400px",
    },
    extend: {
      fontFamily: {
        dmSans: ["DM Sans", "sans-serif"],
        body: ["Inter", "sans-serif"],
      },
      colors: {
        ink: "#191919",
        linen: "#EFEAE3",
        line: "#DBD6CF",
        violet: {
          DEFAULT: "#5636C7", // main accent
          light: "#A98BFF", // accent on black
        },
      },
    },
  },
  plugins: [],
};
