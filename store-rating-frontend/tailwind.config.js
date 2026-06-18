/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563eb",
        secondary: "#7c3aed",
        dark: "#0f172a",
      },
      boxShadow: {
        glass: "0 8px 32px rgba(31,38,135,.2)"
      }
    },
  },
  plugins: [],
}