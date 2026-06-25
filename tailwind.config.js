/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
      colors: {
        trustBlue: {
          50: "#eff6ff",
          100: "#dbeafe",
          300: "#93c5fd",
          500: "#2563eb",
          600: "#1d4ed8",
          700: "#1d3f8f",
          800: "#1e3a8a",
          900: "#172554",
          950: "#0b1235",
        },
        emeraldSoft: {
          300: "#6ee7b7",
          500: "#10b981",
          600: "#059669",
          700: "#047857",
        },
        ink: {
          900: "#0f172a",
        },
      },
      boxShadow: {
        soft: "0 10px 30px rgba(15, 23, 42, 0.08)",
        premium: "0 20px 45px rgba(15, 23, 42, 0.18)",
        glow: "0 0 0 1px rgba(255,255,255,0.14), 0 14px 32px rgba(37,99,235,0.25)",
      },
      zIndex: {
        sticky: "40",
        toast: "50",
      },
    },
  },
  plugins: [],
};
