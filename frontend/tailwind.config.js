/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          DEFAULT: '#F4ECD8',
          light: '#FAF3E0',
        },
        ink: {
          DEFAULT: '#2C1E16',
        },
        gold: {
          DEFAULT: '#C5A059',
        },
        crimson: {
          DEFAULT: '#8B0000',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        merriweather: ['Merriweather', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
