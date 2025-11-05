/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00d4aa',
        dark: '#0f0f23',
        card: '#1a1a2e',
        border: '#16213e',
      }
    },
  },
  plugins: [],
}