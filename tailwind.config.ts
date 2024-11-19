import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
        "auth-sidebar-gradient":
          "linear-gradient(180deg, rgba(39, 38, 38, 0.00) 8.33%, #171717 100%)",
      },
      colors: {
        primary: "#053559",
        secondary: "#FF3366",
        grayish: "#737373",
        blueish: "#E7F5FF",
        //***** */ correct naming convention
        //******* */ This is preferred because the names are descriptive and they match what is on Figma
        blueDarker: "#053559",
        whiteLight: "#FFFFFF",
        greyLight: "#E9E9E9",
        lightGrey: "#B9B9B9",
        navyBlueNormal: "#0D1821",
        blueLight: "#E7F5FF",
        whiteDark: "#BFBFBF",
        whiteDarker: "#595959",
        error: "#FF2121",
        pinkLight: "#FFEBF0",
        blueNormal: "#0D98FE",
        pinkNormal: "#FF3366",
        pinkDark: "#cc294f",
        lightBlue: "#DBF0FF",
        cyanLight: "#EAF9F8",
        cyanNormal: "#259D92",
        whiteLightHover: "#FAFAFA",
        whiteDarkHover: "#999",
      },
      screens: {
        fold: "360px",
        minDesktop: "1050px",
        midDesktop: "1100px",
        maxDesktop: "1300px",
        tablet: { min: "500px", max: "759px" },
        tabletMini: { min: "361px", max: "499px" },
        ipadMiniAbove: "760px",
        ipadAir: { min: "820px", max: "1180px" },
        ipadPro: { min: "1024px", max: "1366px" },
        ipadMini: { min: "768px", max: "1023px" },
        ultraWide: "2000px",
      },
      fontFamily: {
        sf: ["var(--font-sf-pro)"],
        neue: ["var(--font-neue)"],
      },
    },
  },
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  plugins: [require("tailwind-scrollbar")],
};
export default config;
