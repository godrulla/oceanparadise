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
        ocean: {
          50: "#f0f9ff",
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
          400: "#38bdf8",
          500: "#0ea5e9",
          600: "#0284c7",
          700: "#0369a1",
          800: "#075985",
          900: "#0c4a6e",
          950: "#082f49",
        },
        silver: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        },
        platinum: {
          50: "#f9fafb",
          100: "#f3f4f6",
          200: "#e5e7eb",
          300: "#d1d5db",
          400: "#9ca3af",
          500: "#6b7280",
          600: "#4b5563",
          700: "#374151",
          800: "#1f2937",
          900: "#111827",
          950: "#030712",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "Poppins", "system-ui", "sans-serif"],
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "serif"],
        display: ["var(--font-poppins)", "Poppins", "sans-serif"],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-in-out",
        "slide-up": "slideUp 0.6s ease-out",
        "float": "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(20px)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
      },
      backgroundImage: {
        "gradient-ocean": "linear-gradient(135deg, #082f49 0%, #0369a1 100%)",
        "gradient-ocean-light": "linear-gradient(135deg, #bae6fd 0%, #7dd3fc 100%)",
        "gradient-ocean-dark": "linear-gradient(135deg, #082f49 0%, #0c4a6e 100%)",
        "gradient-ocean-text": "linear-gradient(90deg, #082f49 0%, #0369a1 100%)",
        "gradient-luxury": "linear-gradient(135deg, #334155 0%, #64748b 100%)",
        "gradient-silver": "linear-gradient(135deg, #e2e8f0 0%, #cbd5e1 100%)",
        "gradient-platinum": "linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%)",
        "gradient-accent": "linear-gradient(135deg, #0284c7 0%, #0ea5e9 100%)",
        "gradient-elegant": "linear-gradient(135deg, #1e293b 0%, #475569 100%)",
      },
      boxShadow: {
        "ocean": "0 10px 20px rgba(8, 47, 73, 0.2)",
        "luxury": "0 10px 20px rgba(30, 41, 59, 0.2)",
        "silver": "0 10px 20px rgba(100, 116, 139, 0.15)",
        "elegant": "0 20px 40px rgba(15, 23, 42, 0.15)",
      },
    },
  },
  plugins: [],
};

export default config;