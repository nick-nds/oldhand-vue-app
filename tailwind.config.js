/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Nunito', 'sans-serif'],
        serif: ['Comfortaa', 'sans-serif'],
        display: ['Quicksand', 'sans-serif'],
      },
      colors: {
        cream: '#FAF7F2',
        sage: {
          50: '#f6f7f4',
          100: '#e9eae4',
          200: '#d4d6cb',
          300: '#b1b5a3',
          400: '#8e9479',
          500: '#6e7559',
          600: '#575f46',
          700: '#434938',
          800: '#353b2e',
          900: '#2c3126',
        },
        terracotta: {
          50: '#fdf8f6',
          100: '#f9ebe5',
          200: '#f3d5c8',
          300: '#e8b5a0',
          400: '#da8d6f',
          500: '#ce6f4e',
          600: '#c05942',
          700: '#9f4537',
          800: '#823b32',
          900: '#6b322b',
        },
        charcoal: '#2C2C2C',
        primary: {
          50: '#f6f7f4',
          100: '#e9eae4',
          200: '#d4d6cb',
          300: '#b1b5a3',
          400: '#8e9479',
          500: '#6e7559',
          600: '#575f46',
          700: '#434938',
          800: '#353b2e',
          900: '#2c3126',
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}