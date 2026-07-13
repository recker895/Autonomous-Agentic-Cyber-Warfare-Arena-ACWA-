/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#101820",
        steel: "#3f5666",
        signal: "#e4572e",
        mint: "#2fbf71",
        amber: "#f2c14e",
      },
      boxShadow: {
        panel: "0 12px 34px rgba(16, 24, 32, 0.12)",
      },
    },
  },
  plugins: [],
};
