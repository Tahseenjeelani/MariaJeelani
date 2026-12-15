import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#08090d',
        ivory: '#f4f3f7',
        violet: '#a88bfa',
        cyan: '#75e4f5',
      },
      fontFamily: {
        sans: ['Inter Variable', 'sans-serif'],
        display: ['Manrope Variable', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config;
