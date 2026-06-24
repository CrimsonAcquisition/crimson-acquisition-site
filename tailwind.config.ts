import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
        serif: ["Georgia", "Cambria", "Times New Roman", "serif"],
      },
      colors: {
        crimson: {
          50: "#fdf2f2",
          100: "#f7dede",
          500: "#b72727",
          600: "#9e1e1e",
          700: "#771717",
          800: "#5a1111",
        },
        ink: "#111111",
        charcoal: "#2a2d31",
      },
      boxShadow: {
        soft: "0 18px 60px rgba(17, 17, 17, 0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
