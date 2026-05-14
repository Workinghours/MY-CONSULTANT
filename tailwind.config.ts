import type { Config } from "tailwindcss";

export default {
  content: ["./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0B1020",
        card: "#111A33",
        accent: "#4F8CFF",
        mint: "#2DD4BF"
      }
    }
  },
  plugins: []
} satisfies Config;
