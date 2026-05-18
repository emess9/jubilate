/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          // paleta cromatica
          dark: '#003D5E',
          blue: '#0076B6',
          bg: '#FDFBF7',
          accent: '#FF8C42',
          surface: '#E5EBF0',
          success: '#34D399',
        },
      },
      fontFamily: {
        // modak para titulos y montserrat para el contenido
        sans: ['Montserrat', 'sans-serif'],
        modak: ['Modak', 'cursive'],
      },
    },
  },
  plugins: [],
}
