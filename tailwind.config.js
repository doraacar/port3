/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#020d1a',
          900: '#06182e',
          800: '#0b2748',
          700: '#0e3460',
          600: '#134077',
        },
        gold: {
          300: '#e8cc88',
          400: '#e0b85f',
          500: '#c99a3d',
          600: '#b3882e',
          700: '#9a7224',
        },
        slate: {
          50: '#F8FAFC',
          100: '#F1F5F9',
          200: '#E2E8F0',
          300: '#CBD5E1',
          400: '#94A3B8',
          500: '#64748B',
          600: '#475569',
          700: '#334155',
          800: '#1E293B',
          900: '#0F172A',
          950: '#020617',
        },
        brand: {
          50: '#fdf8ee',
          100: '#f9eecc',
          200: '#f2da97',
          300: '#e8cc88',
          400: '#e0b85f',
          500: '#c99a3d',
          600: '#b3882e',
          700: '#9a7224',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in-up': 'fadeInUp 0.7s ease-out forwards',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
