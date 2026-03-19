/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      colors: {
        brand: {
          DEFAULT: '#7C3AED',
          light: '#A78BFA',
          dark: '#5B21B6',
        },
        success: '#10B981',
        warning: '#F59E0B',
        background: '#F8FAFC',
      },
      fontFamily: {
        sans: ['Nunito', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
