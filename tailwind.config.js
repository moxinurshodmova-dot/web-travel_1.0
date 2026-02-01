/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'sky-blue': {
          light: '#87CEEB',
          DEFAULT: '#4A90E2',
          dark: '#2E5C8A',
        },
        'coral': {
          light: '#FF8C42',
          DEFAULT: '#FF6B6B',
          dark: '#E55555',
        },
      },
      fontFamily: {
        'heading': ['Montserrat', 'sans-serif'],
        'body': ['Open Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
