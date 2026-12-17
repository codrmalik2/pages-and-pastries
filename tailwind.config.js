/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        cream: '#FFFDF9',
        blush: '#FCE7F3',
        sage: '#D1FAE5',
        cocoa: '#4A3525',
        line: '#F3E8E2',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      boxShadow: {
        pink: '0 12px 30px -8px rgba(244, 114, 182, 0.35)',
        sage: '0 12px 30px -8px rgba(52, 211, 153, 0.35)',
        soft: '0 10px 30px -10px rgba(74, 53, 37, 0.25)',
      },
    },
  },
  plugins: [],
}
