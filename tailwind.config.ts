import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#F5F0E8',
        alpine: {
          DEFAULT: '#061A4D',
          deep: '#061A4D',
          racing: '#0033A0',
        },
        bwt: {
          DEFAULT: '#FF1E78',
          pink: '#FF1E78',
          dark: '#55021A',
        },
        ink: {
          DEFAULT: '#061A4D',
          muted: '#4A5568',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(6, 26, 77, 0.06), 0 1px 2px rgba(6, 26, 77, 0.04)',
        'card-hover': '0 4px 16px rgba(6, 26, 77, 0.08), 0 2px 6px rgba(6, 26, 77, 0.04)',
      },
      borderRadius: {
        card: '16px',
      },
    },
  },
  plugins: [],
};

export default config;
