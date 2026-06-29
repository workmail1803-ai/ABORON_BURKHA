import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.25rem", lg: "2rem" },
      screens: { "2xl": "1280px" },
    },
    extend: {
      colors: {
        // ABORON brand system
        maroon: {
          DEFAULT: "#5A1A2B",
          deep: "#3E0F1C",
          soft: "#7A2A3D",
          50: "#FBEFF1",
        },
        charcoal: {
          DEFAULT: "#211D1E",
          soft: "#2C2729",
          light: "#3A3335",
        },
        ink: "#0E0C0D",
        gold: {
          DEFAULT: "#C9A24B",
          light: "#E6C878",
          deep: "#A8842F",
        },
        rose: {
          gold: "#B76E79",
          soft: "#D7A2AB",
        },
        cream: "#F7F2EA",
        ivory: "#FBF8F2",
        sand: "#EDE4D6",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        bengali: ["var(--font-bengali)", "var(--font-sans)", "sans-serif"],
      },
      boxShadow: {
        soft: "0 2px 8px -2px rgba(14, 12, 13, 0.08), 0 6px 24px -8px rgba(14, 12, 13, 0.12)",
        lift: "0 10px 40px -12px rgba(58, 15, 28, 0.28)",
        gold: "0 6px 24px -10px rgba(201, 162, 75, 0.5)",
      },
      backgroundImage: {
        "gold-sheen":
          "linear-gradient(135deg, #E6C878 0%, #C9A24B 45%, #A8842F 100%)",
        "maroon-veil":
          "radial-gradient(120% 120% at 0% 0%, #5A1A2B 0%, #3E0F1C 55%, #211D1E 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
        "spin-slow": {
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.22, 1, 0.36, 1) both",
        shimmer: "shimmer 1.6s infinite",
        "spin-slow": "spin-slow 1s linear infinite",
      },
      letterSpacing: {
        luxe: "0.22em",
      },
    },
  },
  plugins: [],
};

export default config;
