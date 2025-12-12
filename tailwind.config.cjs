/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{ts,tsx,js,jsx}'],
  theme: {
    extend: {
      colors: {
        'soft-blue': '#eaf9fb',
        'card-blue': '#dff4fb',
        'accent-blue': '#5aa9c0',
        'deep-blue': '#0f3b41',
        'progress-bg': '#e6eff0'
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        serif: ['"Playfair Display"', 'serif']
      },
      borderRadius: {
        'xl-2': '28px'
      }
    },
  },
  plugins: [],
}
