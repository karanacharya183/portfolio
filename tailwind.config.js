/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdf8ec',
          100: '#f9ecc8',
          200: '#f2d48e',
          300: '#ebb84d',
          400: '#e09c28',
          500: '#c47f18',
          600: '#9e6214',
          700: '#7a4a14',
          800: '#5c3716',
          900: '#3d2410',
        },
        dark: {
          50: '#f5ead8',
          100: '#c0a888',
          200: '#8b7050',
          300: '#4a3420',
          400: '#2a1e10',
          500: '#1a1208',
          600: '#120d06',
          700: '#0d0904',
          800: '#080604',
          900: '#040302',
        },
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        'cinzel-deco': ['"Cinzel Decorative"', 'serif'],
        raleway: ['Raleway', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 3s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '1' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(200,130,40,0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(200,130,40,0.6)' },
        },
      },
    },
  },
  plugins: [],
};
