/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        darkBg: "#0B1120",
        purpleAccent: "#A855F7",
        goldAccent: "#F59E0B",
        navyDark: "#0F1F3D",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"],
      },
      boxShadow: {
        neon: "0 0 15px rgba(168, 85, 247, 0.4)",
        neonGlow: "0 0 35px rgba(168, 85, 247, 0.2)",
      }
    },
  },
  plugins: [],
}
