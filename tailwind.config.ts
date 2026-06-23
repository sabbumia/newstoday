import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    screens: {
      sm: "576px",
      md: "768px",
      lg: "992px",
      xl: "1200px",
      xxl: "1600px",
    },
    container: {
      center: true,
      padding: "15px",
      screens: {
        sm: "540px",
        md: "720px",
        lg: "960px",
        xl: "1140px",
      },
    },
    extend: {
      colors: {
        main: "var(--main-color)",
        heading: "var(--heading-color)",
        paragraph: "var(--paragraph-color)",
        "search-bg": "var(--search-bg-color)",
        topbar: "#1c3459",
        dark: "#102950",
        sky: "#f7fbff",
        yellow: "#ffbe00",
        tag: {
          blue: "var(--main-color)",
          "blue-hover": "#0f68c0",
          orange: "#fa6400",
          "orange-hover": "#fa2000",
          purple: "#7530ff",
          "purple-hover": "#6227da",
          red: "#ed1c24",
          "red-hover": "#d21c23",
          green: "#00bff3",
          "green-hover": "#18a9d1",
          "light-green": "#8dc63f",
          "light-green-hover": "#74ad27",
        },
      },
      fontFamily: {
        sans: ["var(--body-font)"],
        heading: ["var(--heading-font)"],
      },
      fontSize: {
        h1: ["60px", "1.3333333333"],
        h2: ["40px", "1.3380952381"],
        h3: ["36px", "1.3833333333"],
        h4: ["30px", "1.3380952381"],
        h5: ["24px", "1.3380952381"],
        h6: ["18px", "1.3380952381"],
      },
      lineHeight: {
        base: "1.7",
      },
      transitionDuration: {
        400: "400ms",
      },
      boxShadow: {
        submenu: "0 0 15px 0 rgba(0, 0, 0, 0.05)",
      },
      keyframes: {
        spin1: {
          "0%, 100%": { transform: "scale(0)" },
          "50%": { transform: "scale(1)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
