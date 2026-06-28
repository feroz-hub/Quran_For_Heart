/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#071612',
        emeraldDeep: '#052e26',
        emeraldSoft: '#0f6b55',
        pearl: '#fff8eb',
        cream: '#f5ead2',
        gold: '#d8b45f',
        goldSoft: '#f1d99a',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        sacred: '0 24px 90px rgba(0, 0, 0, 0.34)',
        glow: '0 0 70px rgba(216, 180, 95, 0.24)',
      },
      backgroundImage: {
        'sacred-gradient':
          'linear-gradient(135deg, #03100e 0%, #062b25 34%, #101c2e 72%, #241c10 100%)',
      },
    },
  },
  plugins: [],
};
