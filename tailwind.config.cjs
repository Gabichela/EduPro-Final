/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: { 
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        brandPurple: '#7c3aed',
        brandIndigo: '#6d28d9',
      }
    }
  },
  plugins: [
    require('@tailwindcss/typography'), // Agregado para usar la clase 'prose'
  ],
};

