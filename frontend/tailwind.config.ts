import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07111f',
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
          900: '#0d4b36'
        }
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(24,182,127,0.18), 0 24px 60px rgba(7,17,31,0.24)'
      }
    }
  },
  plugins: []
};

export default config;
