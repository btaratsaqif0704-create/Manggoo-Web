/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FFF9EE',
          soft: '#FAF2E1',
          warm: '#F5E8CD',
        },
        mango: {
          yellow: '#FFC627',
          gold: '#FFB000',
          orange: '#FF6B00',
          deep: '#E85300',
        },
        forest: {
          DEFAULT: '#142B1E',
          muted: '#2D4739',
          light: '#3E5E4D',
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        serif: ['"Instrument Serif"', 'serif'],
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}
