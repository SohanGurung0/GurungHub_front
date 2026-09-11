// tailwind.config.js
const defaultTheme = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#fa5c5c',
        "brand-red": '#ff2449',
        "bg-dark": '#121212',
        "bg-light": '#f4f4f4',
        surface: '#ffffff',
        "text-primary": '#222222',
        "text-muted": '#666666',
        border: '#dddddd',
        "accent-hover": '#da2c2c',
      },
      spacing: {
        1: '4px',
        2: '8px',
        3: '12px',
        4: '16px',
        5: '24px',
        6: '32px',
        8: '48px',
      },
      fontFamily: {
        primary: ['"Lato"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        sm: '3px',
        DEFAULT: '4px',
        lg: '6px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,0.1)',
        header: '0 1px 2px rgba(0,0,0,0.05)',
      },
      fontSize: {
        h1: ['1.75rem', { lineHeight: '1.2', fontWeight: 'bold' }],
        h2: ['1.25rem', { lineHeight: '1.3', fontWeight: 'bold' }],
        h3: ['1rem', { lineHeight: '1.4', fontWeight: 'bold' }],
        body: ['0.9375rem', { lineHeight: '1.5' }],
        sm: ['0.8125rem', { lineHeight: '1.5' }],
        xs: ['0.75rem', { lineHeight: '1.4' }],
      },
    },
  },
  plugins: [],
};
