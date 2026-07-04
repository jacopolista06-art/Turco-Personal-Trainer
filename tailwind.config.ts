import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Palette: nero, bianco, blu elettrico
        ink: {
          950: '#050506',
          900: '#0a0a0b',
          800: '#111114',
          700: '#1a1a1f',
          600: '#26262d',
        },
        electric: {
          50: '#e8f1ff',
          100: '#cfe2ff',
          200: '#9dc4ff',
          300: '#6ba6ff',
          400: '#3a88ff',
          500: '#0a84ff', // blu elettrico principale
          600: '#0066ff',
          700: '#0047b3',
          800: '#003080',
          900: '#001a47',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-inter)', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(10,132,255,0.25), 0 8px 40px -8px rgba(10,132,255,0.45)',
        'glow-lg': '0 0 60px -10px rgba(10,132,255,0.55)',
        card: '0 10px 40px -12px rgba(0,0,0,0.35)',
      },
      backgroundImage: {
        'grid-dark':
          'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
        'radial-electric':
          'radial-gradient(60% 60% at 50% 0%, rgba(10,132,255,0.18) 0%, rgba(10,132,255,0) 70%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%,100%': { transform: 'scale(1.8)', opacity: '0' },
        },
        shimmer: {
          '100%': { transform: 'translateX(100%)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16,1,0.3,1) both',
        float: 'float 6s ease-in-out infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.4,0,0.6,1) infinite',
        shimmer: 'shimmer 2.5s infinite',
      },
    },
  },
  plugins: [],
};

export default config;
