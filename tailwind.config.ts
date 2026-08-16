import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class", // <--- THIS IS THE MAGIC LINE
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
export default config;
