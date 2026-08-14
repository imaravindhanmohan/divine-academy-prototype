/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          900: '#0B0B0B',
          800: '#111111',
          700: '#161616',
          600: '#1c1c1c',
          500: '#222222',
          400: '#2e2e2e',
        },
        gold: {
          50: '#FBF6E3',
          100: '#F7EFC2',
          200: '#F0E08C',
          300: '#E8C766',
          400: '#D4AF37',
          500: '#C49A2A',
          600: '#A8861E',
          700: '#8A6E16',
          800: '#6B5510',
          900: '#4D3C0B',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        gold: '0 0 30px rgba(212, 175, 55, 0.25)',
        'gold-lg': '0 0 60px rgba(212, 175, 55, 0.35)',
        'inner-gold': 'inset 0 0 20px rgba(212, 175, 55, 0.1)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'pulse-gold': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
      },
      animation: {
        shimmer: 'shimmer 3s linear infinite',
        float: 'float 4s ease-in-out infinite',
        'pulse-gold': 'pulse-gold 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
