import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Candlelit espresso base
        espresso: {
          DEFAULT: "#0F0A08",
          light: "#1A120E",
          lighter: "#251813",
        },
        // Candlelit cream (text on dark, card surfaces)
        cream: {
          DEFAULT: "#FDF6EC",
          dim: "#E8DCC8",
        },
        // Antique gold (primary accent / light source)
        gold: {
          DEFAULT: "#D4A657",
          light: "#F5D485",
          deep: "#B8863F",
        },
        // Dusty rose + deep rose (secondary accent)
        rose: {
          DEFAULT: "#E8B4BC",
          deep: "#C9184A",
          wine: "#7A1F3D",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
      },
      backgroundImage: {
        "candlelit-radial":
          "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(212,166,87,0.18), transparent 60%), radial-gradient(ellipse 60% 50% at 90% 90%, rgba(201,24,74,0.12), transparent 60%)",
        "gold-rose-gradient":
          "linear-gradient(135deg, #D4A657 0%, #E8B4BC 50%, #C9184A 100%)",
        "gold-shimmer":
          "linear-gradient(90deg, #B8863F 0%, #F5D485 50%, #B8863F 100%)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) translateX(0) rotate(0deg)" },
          "25%": { transform: "translateY(-18px) translateX(8px) rotate(4deg)" },
          "50%": { transform: "translateY(-6px) translateX(-6px) rotate(-3deg)" },
          "75%": { transform: "translateY(-24px) translateX(4px) rotate(2deg)" },
        },
        "petal-fall": {
          "0%": { transform: "translateY(-10vh) translateX(0) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateY(110vh) translateX(var(--drift, 40px)) rotate(360deg)", opacity: "0" },
        },
        sparkle: {
          "0%, 100%": { transform: "scale(0.6)", opacity: "0.3" },
          "50%": { transform: "scale(1.15)", opacity: "1" },
        },
        "flicker": {
          "0%, 100%": { opacity: "1", transform: "scaleY(1)" },
          "25%": { opacity: "0.85", transform: "scaleY(0.96) translateX(-1px)" },
          "50%": { opacity: "0.95", transform: "scaleY(1.03)" },
          "75%": { opacity: "0.8", transform: "scaleY(0.94) translateX(1px)" },
        },
        "shimmer-text": {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
        "gentle-pulse": {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.04)" },
        },
        "seal-crack": {
          "0%": { transform: "scale(1) rotate(0deg)", opacity: "1" },
          "60%": { transform: "scale(1.3) rotate(8deg)", opacity: "1" },
          "100%": { transform: "scale(0) rotate(25deg)", opacity: "0" },
        },
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        "petal-fall": "petal-fall linear forwards",
        sparkle: "sparkle 2.2s ease-in-out infinite",
        flicker: "flicker 3s ease-in-out infinite",
        "shimmer-text": "shimmer-text 4s linear infinite",
        "gentle-pulse": "gentle-pulse 2.5s ease-in-out infinite",
        "seal-crack": "seal-crack 0.6s ease-in forwards",
      },
    },
  },
  plugins: [],
};
export default config;
