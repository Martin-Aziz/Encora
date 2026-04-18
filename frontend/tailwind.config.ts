import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#07111f',
          deep: '#050a12',
          space: '#08111d',
          nebula: '#0c1829',
        },
        teal: {
          50: '#eefdf7',
          100: '#d6fbec',
          200: '#a9f3d5',
          300: '#71e8bd',
          400: '#31d69d',
          500: '#18b67f',
          600: '#0e8f62',
          700: '#0d7150',
          800: '#0f5a41',
          900: '#0d4b36',
        },
        aurora: {
          DEFAULT: '#00d4a1',
          50: '#f0fdf9',
          100: '#ccfbef',
          200: '#99f6df',
          300: '#5eeece',
          400: '#2dd4bf',
          500: '#00d4a1',
          600: '#00a97f',
          700: '#007d5e',
          800: '#00614a',
          900: '#00503e',
        },
        nova: {
          DEFAULT: '#6366f1',
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1',
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
        },
        violet: {
          50: '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(0,212,161,0.15), 0 24px 60px rgba(5,10,18,0.4)',
        'glow-sm': '0 0 0 1px rgba(0,212,161,0.1), 0 8px 24px rgba(5,10,18,0.3)',
        'glow-lg': '0 0 0 1px rgba(0,212,161,0.2), 0 40px 80px rgba(5,10,18,0.6)',
        nova: '0 0 0 1px rgba(99,102,241,0.2), 0 20px 40px rgba(5,10,18,0.4)',
        'inner-glow': 'inset 0 1px 0 rgba(255,255,255,0.08)',
        float: '0 32px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)',
      },
      backgroundImage: {
        'aurora-gradient': 'linear-gradient(135deg, #00d4a1, #6366f1)',
        'space-gradient': 'linear-gradient(180deg, #08111d 0%, #050a12 100%)',
        'glass-shine': 'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.02) 100%)',
        'message-sent': 'linear-gradient(135deg, #00d4a1 0%, #00b38a 100%)',
      },
      animation: {
        'fade-up': 'fade-up 0.4s ease forwards',
        'fade-in': 'fade-in 0.3s ease forwards',
        'slide-in-left': 'slide-in-left 0.35s ease forwards',
        'slide-in-right': 'slide-in-right 0.35s ease forwards',
        'scale-in': 'scale-in 0.25s ease forwards',
        'typing': 'typing-bounce 1.4s ease infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 3s ease-in-out infinite',
        'aurora-shift': 'aurora-shift 8s ease infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'ring-pulse': 'ring-pulse 2s ease-out infinite',
        'spin-slow': 'spin 8s linear infinite',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'slide-in-left': {
          '0%': { opacity: '0', transform: 'translateX(-12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(12px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'scale-in': {
          '0%': { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'typing-bounce': {
          '0%, 60%, 100%': { transform: 'translateY(0)' },
          '30%': { transform: 'translateY(-5px)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'glow-pulse': {
          '0%, 100%': { opacity: '0.5' },
          '50%': { opacity: '1' },
        },
        'aurora-shift': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'ring-pulse': {
          '0%': { boxShadow: '0 0 0 0 rgba(0, 212, 161, 0.4)' },
          '70%': { boxShadow: '0 0 0 10px rgba(0, 212, 161, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(0, 212, 161, 0)' },
        },
      },
      transitionTimingFunction: {
        'spring': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};

export default config;
