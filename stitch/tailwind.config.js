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
        "surface-container": "#1f1f25",
        "surface-container-low": "#1e1e24",
        "surface-container-lowest": "#131318",
        "surface-container-high": "#26262d",
        "surface-variant": "#44475a",
        "on-surface": "#e3e3e8",
        "on-surface-variant": "#9a9db0",
        "on-background": "#e3e3e8",
        primary: "#1946b0",
        "primary-container": "#3a5bc7",
        "primary-fixed-dim": "#b5c4ff",
        "on-primary": "#ffffff",
        accent: "#b5c4ff",
        border: "rgba(67, 70, 83, 0.3)",
        "outline-variant": "#44475a",
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif'],
        body: ['Manrope', 'sans-serif'],
        label: ['Manrope', 'sans-serif'],
      },
      boxShadow: {
        'glow': '0 0 15px rgba(25, 70, 176, 0.3)',
        'glow-accent': '0 0 15px rgba(181, 196, 255, 0.3)',
      }
    },
  },
  plugins: [],
}
