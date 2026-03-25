import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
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
        // Luxury Color System - Avant-garde Minimalism
        mocha: {
          50: "#F7F3F0",
          100: "#EDE4DD",
          200: "#DACAB9",
          300: "#C8B096",
          400: "#B59673",
          500: "#A0826D",
          600: "#8B7355",
          700: "#6D5A43",
          800: "#4F4032",
          900: "#332720",
        },
        sage: {
          50: "#F2F6EF",
          100: "#E5EEDF",
          200: "#CBDDBE",
          300: "#B5C9A4",
          400: "#9CAF88",
          500: "#8A9D75",
          600: "#7A9463",
          700: "#63774F",
          800: "#4D5A3C",
          900: "#363E2A",
        },
        'warm-gray': {
          50: "#F8F9FA",
          100: "#F1F3F4",
          200: "#E8EAED",
          300: "#DADCE0",
          400: "#BDC1C6",
          500: "#9AA0A6",
          600: "#80868B",
          700: "#5F6368",
          800: "#3C4043",
          900: "#202124",
        },
        'sophisticated-dark': "#374151",
        'luxury-white': "#FEFEFE",
        // Dark Theme Colors - Elegant Dark Blues
        'dark-ocean': {
          50: "#0f172a",   // Darkest
          100: "#1e293b",  // Very Dark
          200: "#334155",  // Dark 
          300: "#475569",  // Medium Dark
          400: "#64748b",  // Medium
          500: "#94a3b8",  // Light Medium
          600: "#cbd5e1",  // Light
          700: "#e2e8f0",  // Very Light
          800: "#f1f5f9",  // Almost White
          900: "#f8fafc",  // Near White
        },
        'midnight': {
          50: "#020617",   // Almost Black
          100: "#0f172a",  // Very Dark Blue
          200: "#1e293b",  // Dark Blue
          300: "#334155",  // Medium Dark Blue
          400: "#475569",  // Medium Blue
          500: "#64748b",  // Light Blue Gray
          600: "#94a3b8",  // Lighter Blue Gray
          700: "#cbd5e1",  // Light Gray Blue
          800: "#e2e8f0",  // Very Light
          900: "#f1f5f9",  // Almost White
        },
        coral: {
          50: "#fef2f2",
          100: "#fee2e2",
          200: "#fecaca", 
          300: "#fca5a5",
          400: "#f87171",
          500: "#ef4444",
          600: "#dc2626",
          700: "#b91c1c",
          800: "#991b1b",
          900: "#7f1d1d",
        },
        emerald: {
          50: "#ecfdf5",
          100: "#d1fae5",
          200: "#a7f3d0",
          300: "#6ee7b7",
          400: "#34d399",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
          800: "#065f46",
          900: "#064e3b",
        },
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "Poppins", "system-ui", "sans-serif"],
        serif: ["var(--font-cormorant)", "Cormorant Garamond", "serif"],
        display: ["var(--font-poppins)", "Poppins", "sans-serif"],
      },
      fontSize: {
        // Luxury Typography - Smaller, More Refined Sizes
        'xs': ['0.75rem', { lineHeight: '1rem' }],      // 12px
        'sm': ['0.8125rem', { lineHeight: '1.125rem' }], // 13px  
        'base': ['0.875rem', { lineHeight: '1.25rem' }], // 14px
        'lg': ['0.9375rem', { lineHeight: '1.375rem' }], // 15px
        'xl': ['1rem', { lineHeight: '1.5rem' }],        // 16px
        '2xl': ['1.125rem', { lineHeight: '1.625rem' }], // 18px
        '3xl': ['1.25rem', { lineHeight: '1.75rem' }],   // 20px
        '4xl': ['1.5rem', { lineHeight: '2rem' }],       // 24px
        '5xl': ['1.875rem', { lineHeight: '2.25rem' }],  // 30px
        '6xl': ['2.25rem', { lineHeight: '2.5rem' }],    // 36px
        '7xl': ['3rem', { lineHeight: '3.25rem' }],      // 48px
        '8xl': ['4rem', { lineHeight: '4.25rem' }],      // 64px
        '9xl': ['5rem', { lineHeight: '5.25rem' }],      // 80px
      },
      backgroundImage: {
        "gradient-ocean": "linear-gradient(135deg, #082f49 0%, #0369a1 100%)",
        "gradient-luxury": "linear-gradient(135deg, #334155 0%, #64748b 100%)",
        "gradient-mocha": "linear-gradient(135deg, #A0826D 0%, #8B7355 100%)",
        "gradient-sage": "linear-gradient(135deg, #9CAF88 0%, #7A9463 100%)",
        "gradient-luxury-mocha": "linear-gradient(135deg, #A0826D 0%, #9CAF88 100%)",
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        '2xl': '40px',
        '3xl': '64px',
      },
    },
  },
  plugins: [],
};

export default config;