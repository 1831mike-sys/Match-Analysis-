/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#05070d',
          900: '#0a0f1f',
          800: '#111a33',
          700: '#182449',
          600: '#22315f',
        },
        brand: {
          green: '#1fb374',
          greenDark: '#148a58',
          greenLight: '#5fd9a4',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
