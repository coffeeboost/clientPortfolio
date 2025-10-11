
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}'
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0b1020',
        surface: '#121833',
        surface2: '#0f1530',
        text: '#e8ecff',
        muted: '#a7b1d6',
        primary: '#6aa7ff',
        primary600: '#4f8ff0',
        accent: '#6df0c2',
      },
      boxShadow: {
        'ring': '0 0 0 4px #88b1ff44',
      },
    },
  },
  plugins: [],
}
