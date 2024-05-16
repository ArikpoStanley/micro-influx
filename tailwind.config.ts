import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        primary: '#053559',
        secondary: '#FF3366',
        grayish: '#737373',
        blueish: '#E7F5FF',
      },
      screens: {
        xs: '290px',
        miniFold: { max: '290px' },
        minDesktop: '900px',
        midDesktop: '1024px',
        maxDesktop: '1300px',
      }
    },
  },
  plugins: [
    require('tailwind-scrollbar'),
  ],
};
export default config;
