/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        green: {
          50: '#f3f8f3',
          100: '#e0ede0',
          200: '#c2dbc3',
          300: '#96c098',
          400: '#6aa06d',
          500: '#4a8a4d',
          600: '#3a7040',
          700: '#2f5a34',
          800: '#28482c',
          900: '#223c26',
          950: '#0f2013',
        },
        earth: {
          50: '#faf7f2', // Soft sand
          100: '#f0e8d9', // Warm beige
          200: '#e1d2ba',
          300: '#cbb694',
          400: '#b4966d', // Caramel/Camel
          500: '#a37a52',
          600: '#906245',
          700: '#794d3a', // Cocoa
          800: '#644133', // Espresso
          900: '#52362b',
          950: '#2e1c15', // Deep rich brown
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)'],
        display: ['var(--font-outfit)'],
      }
    },
  },
  plugins: [],
};
