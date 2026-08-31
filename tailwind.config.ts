import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "1.5rem",
      screens: { "2xl": "1120px" },
    },
    extend: {
      colors: {
        ink: {
          950: "#12151b",
          900: "#1b1f27",
          800: "#262b35",
          700: "#3a4150",
          600: "#525a6b",
          500: "#6b7383",
          400: "#8c93a1",
          300: "#b3b9c4",
          200: "#d6dae1",
          100: "#eceef1",
          50: "#f7f8f9",
        },
        accent: {
          700: "#1e2f52",
          600: "#28406f",
          500: "#345186",
          100: "#e7ebf3",
        },
        paper: "#fdfdfc",
      },
      fontFamily: {
        serif: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "-apple-system", "Segoe UI", "sans-serif"],
      },
      maxWidth: {
        a4: "210mm",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
