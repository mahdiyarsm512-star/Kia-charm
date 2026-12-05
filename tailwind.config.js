/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        noir: {
          950: '#0a0a0a',
          900: '#111111',
          800: '#1a1a1a',
          700: '#262626',
          600: '#3d3d3d',
        },
        champagne: {
          200: '#f7ecd2',
          300: '#f0dfb8',
          400: '#e6ce95',
          500: '#d4af5f',
          600: '#b8944a',
          700: '#96763a',
        },
        cream: {
          50: '#fdfbf6',
          100: '#faf6ec',
          200: '#f3ecda',
          300: '#e8dcc2',
        },
      },
      fontFamily: {
        sans: ['Vazirmatn', 'Inter', 'sans-serif'],
        display: ['Cormorant Garamond', 'Vazirmatn', 'serif'],
      },
      letterSpacing: {
        luxe: '0.35em',
      },
    },
  },
  plugins: [],
};
