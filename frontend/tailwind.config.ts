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
        sans: ["Inter", "sans-serif"],
      },
      colors: {
        background: "#FFFFFF",
        foreground: "#1A1A1A",
        muted: "#F5F5F5",
        border: "#E5E5E5",
        subtle: "#6B6B6B",
      },
      letterSpacing: {
        tightest: "-0.04em",
        tighter: "-0.02em",
        caps: "0.12em",
      },
    },
  },
  plugins: [],
};
export default config;
