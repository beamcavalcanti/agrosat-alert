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
        bg:     "#0b1a12",
        surf:   "#112119",
        surf2:  "#172e20",
        "border-c": "#1e3d2a",
        cyan:   "#34d399",
        amber:  "#f59e0b",
        red:    "#ef4444",
        green:  "#22c55e",
        "text-c": "#ecfdf5",
        muted:  "#6b8f78",
        dark:   "#071410",
      },
      fontFamily: {
        sans: ["DM Sans", "sans-serif"],
        mono: ["DM Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;

