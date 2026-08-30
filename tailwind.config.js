/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#040B14',
          900: '#071526',
          800: '#0B1F3A', // Primary Deep Navy
          700: '#0F294C',
          600: '#163B6D',
          500: '#1D4D8E',
        },
        brand: {
          navy: '#0B1F3A',
          blue: '#1E6BFF',
          cyan: '#00C2FF',
          teal: '#00E6D2',
          slate: '#64748B',
          light: '#E6EBF2',
          card: '#0D2444',
          'card-hover': '#112D55',
          border: 'rgba(30, 107, 255, 0.2)',
          'border-light': 'rgba(255, 255, 255, 0.1)',
        },
      },
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hero-radial': 'radial-gradient(circle at 80% 30%, rgba(0, 194, 255, 0.18) 0%, rgba(30, 107, 255, 0.12) 35%, rgba(11, 31, 58, 0) 70%)',
        'cyan-blue-gradient': 'linear-gradient(135deg, #00C2FF 0%, #1E6BFF 100%)',
        'glow-gradient': 'radial-gradient(circle, rgba(0, 194, 255, 0.25) 0%, rgba(30, 107, 255, 0) 70%)',
      },
      boxShadow: {
        'glow-sm': '0 0 15px rgba(0, 194, 255, 0.25)',
        'glow-md': '0 0 25px rgba(30, 107, 255, 0.35)',
        'glow-cyan': '0 0 30px rgba(0, 194, 255, 0.4)',
        'card-hover': '0 20px 40px -15px rgba(4, 11, 20, 0.7), 0 0 20px rgba(0, 194, 255, 0.15)',
      },
      animation: {
        'pulse-subtle': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
}
