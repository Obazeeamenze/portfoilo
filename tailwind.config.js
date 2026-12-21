/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#FF6A00", soft: "#FF8A33" },
        ink: { DEFAULT: "#000000", card: "#0d0d0d", grey: "#1c1c1c", line: "#2a2a2a" },
      },
      fontFamily: {
        display: ["Poppins", "system-ui", "sans-serif"],
        script: ['"Great Vibes"', "cursive"],
      },
      boxShadow: {
        glow: "0 0 30px rgba(255, 106, 0, 0.35)",
      },
    },
  },
  plugins: [],
};
