import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#00a651",
        accent: "#f15a24",
      },
    },
  },
  plugins: [],
};
export default config;
