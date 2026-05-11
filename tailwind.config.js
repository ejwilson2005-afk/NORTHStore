/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}', './lib/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        north: '#070B14',
        star: '#F6C453',
        frost: '#F6F8FB'
      },
      boxShadow: {
        glow: '0 24px 80px rgba(246,196,83,0.22)'
      }
    },
  },
  plugins: [],
};
