/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        root: {
          bg: '#0B0D0F',
          green: '#5FB644',
          'green-dark': '#4a9235',
          card: '#111418',
          border: '#1e2328',
          muted: '#6b7280',
        },
      },
      fontFamily: {
        heading: ['"Archivo Black"', 'sans-serif'],
        body: ['Montserrat', 'sans-serif'],
      },
    },
  },
  plugins: [],
};