/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        olive: {
          50: '#f7f8f3',
          100: '#e9ede1',
          200: '#d3dcc5',
          300: '#b3c29d',
          400: '#93a676',
          500: '#778a58',
          600: '#5d6e43',
          700: '#4a5736',
          800: '#3d462e',
          900: '#333f29',
        },
        ember: {
          50: '#fdf5f0',
          100: '#fae7dc',
          200: '#f3c9af',
          300: '#eba67c',
          400: '#e27c4c',
          500: '#d05a2a',
          600: '#b94721',
          700: '#9a3920',
          800: '#7c2f1e',
          900: '#66291c',
        },
        gold: {
          300: '#e3cd94',
          400: '#d4b96f',
          500: '#c9a961',
          600: '#a9884a',
        },
        charcoal: {
          50: '#f5f4f2',
          100: '#e6e4e0',
          200: '#c9c5bd',
          300: '#a39d91',
          400: '#7c7466',
          500: '#5f584c',
          600: '#4a443b',
          700: '#3b3730',
          800: '#262320',
          900: '#16130f',
        },
        cream: '#faf7f0',
        sand: '#f2ecdf',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.25em',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.9s ease-out both',
        'slow-zoom': 'slow-zoom 14s ease-out both',
      },
    },
  },
  plugins: [],
};
