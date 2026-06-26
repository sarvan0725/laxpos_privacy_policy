import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "media",
  theme: {
    extend: {
      colors: {
        ink: "#111827",
        brand: {
          teal: "#0f766e",
          blue: "#2563eb",
          gold: "#f59e0b"
        }
      },
      boxShadow: {
        soft: "0 24px 70px rgba(15, 23, 42, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
