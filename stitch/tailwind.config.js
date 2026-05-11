/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#131318",
        surface: "#1b1b20",
        primary: "#1946b0",
        accent: "#b5c4ff",
        border: "rgba(67, 70, 83, 0.3)", // #434653 at 30% opacity
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 15px rgba(25, 70, 176, 0.3)',
        'glow-accent': '0 0 15px rgba(181, 196, 255, 0.3)',
      }
    },
  },
  plugins: [],
}
