import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Display font for headings
        syne: ["var(--font-syne)", "sans-serif"],
        // Body font
        dm: ["var(--font-dm-sans)", "sans-serif"],
        // Mono accents
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      colors: {
        accent: "#a8ff57",
        dark: {
          DEFAULT: "#050505",
          card: "#0f0f0f",
          border: "#1c1c1c",
        },
      },
      animation: {
        "spin-slow": "spin 8s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
