import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#1B3A2D",
          dark: "#122821",
          light: "#24503D",
        },
        ivory: {
          DEFAULT: "#F5F0E8",
          dark: "#EBE3D3",
        },
        gold: {
          DEFAULT: "#C9A84C",
          light: "#DCC178",
          dark: "#A8862F",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        sans: ["var(--font-sans)", "sans-serif"],
      },
      backgroundImage: {
        "forest-gradient":
          "linear-gradient(160deg, #1B3A2D 0%, #122821 55%, #0E1F19 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
