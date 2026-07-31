/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#e8f0fb',
          100: '#c5d8f5',
          200: '#9dbdee',
          300: '#6fa0e6',
          400: '#4788e0',
          500: '#1B6FD8',
          600: '#1558B0',
          700: '#0E4189',
          800: '#0A2F65',
          900: '#061C40',
        },
        navy: {
          DEFAULT: '#1B3A6B',
          dark: '#0E2449',
          light: '#2452A0',
        },
        gold: {
          DEFAULT: '#E8A020',
          light: '#F5C042',
          dark: '#C07810',
        },
        accent: '#1B6FD8',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
