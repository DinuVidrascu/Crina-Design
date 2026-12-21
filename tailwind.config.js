/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Warm bronze accent; dark is for light backgrounds
        accent: { DEFAULT: '#c8a27c', dark: '#805c38' },
      },
      fontFamily: {
        montserrat: ['"Montserrat"', 'sans-serif'],
        display: ['"Playfair Display"', 'Georgia', 'serif'], // titles
      },
    },
  },
  plugins: [],
}
