import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#15171a",
        cloud: "#f7f8fb",
        brand: "#0f766e",
        coral: "#e76f51"
      },
      boxShadow: {
        soft: "0 18px 50px rgba(21, 23, 26, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
