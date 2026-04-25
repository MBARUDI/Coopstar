import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#1A3C6E",
          50: "#EBF0FA",
          100: "#C3D2F0",
          200: "#9BB4E6",
          300: "#7396DC",
          400: "#4B78D2",
          500: "#2D5BB8",
          600: "#1A3C6E",
          700: "#122B52",
          800: "#0A1A35",
          900: "#050D1A",
        },
        accent: {
          DEFAULT: "#FF6B35",
          50: "#FFF0EB",
          100: "#FFD4C2",
          200: "#FFB899",
          300: "#FF9C70",
          400: "#FF8047",
          500: "#FF6B35",
          600: "#E5501A",
          700: "#B33D12",
          800: "#802A09",
          900: "#4D1805",
        },
        surface: "#FFFFFF",
        neutral: {
          950: "#030712",
          900: "#111827",
          800: "#1F2937",
          700: "#374151",
          600: "#4B5563",
          500: "#6B7280",
          400: "#9CA3AF",
          300: "#D1D5DB",
          200: "#E5E7EB",
          100: "#F3F4F6",
          50: "#F9FAFB",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Poppins", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "soft-sm": "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
        "soft-md": "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)",
        "soft-lg": "0 10px 15px -3px rgba(0, 0, 0, 0.04), 0 4px 6px -2px rgba(0, 0, 0, 0.02)",
        "soft-xl": "0 20px 25px -5px rgba(0, 0, 0, 0.04), 0 10px 10px -5px rgba(0, 0, 0, 0.02)",
        "glow-blue": "0 0 30px rgba(26, 60, 110, 0.15)",
        "glow-accent": "0 0 30px rgba(255, 107, 53, 0.2)",
        card: "0 2px 12px rgba(0, 0, 0, 0.04)",
        "card-hover": "0 20px 40px rgba(0, 0, 0, 0.08)",
      },
      backgroundImage: {
        "gradient-primary":
          "linear-gradient(135deg, #1A3C6E 0%, #0F1C3F 100%)",
        "gradient-accent":
          "linear-gradient(135deg, #FF6B35 0%, #E5501A 100%)",
        "gradient-hero":
          "linear-gradient(135deg, #0F1C3F 0%, #1A3C6E 50%, #122B52 100%)",
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
