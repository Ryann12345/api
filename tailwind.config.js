/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0a0e17',
        'dark-card': '#111827',
        'dark-border': '#1f2937',
        'accent-blue': '#06b6d4',
        'accent-red': '#ef4444',
        'accent-green': '#22c55e',
        'accent-yellow': '#eab308',
      },
    },
  },
  plugins: [],
}