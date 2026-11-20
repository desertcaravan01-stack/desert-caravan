import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        royal: "#7A1F2B",
        gold: "#D4A54A",
        desert: "#3E2A1E",
        cream: "#FDF6EC",
        paper: "#FFFDF9",
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-body)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 50px rgba(62, 42, 30, .12)",
      },
    },
  },
  plugins: [],
};

export default config;