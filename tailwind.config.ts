import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#183C32",
          deep: "#112B24",
          light: "#224E41",
        },
        gold: {
          DEFAULT: "#C6A66B",
          light: "#D8BC88",
          muted: "#B39256",
        },
        ivory: "#F8F5EF",
        cream: "#EAE3D6",
        charcoal: "#242723",
        sage: "#A5B5A2",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "system-ui", "sans-serif"],
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      boxShadow: {
        editorial: "0 20px 60px -15px rgba(24, 60, 50, 0.12)",
        card: "0 12px 35px -10px rgba(36, 39, 35, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;

