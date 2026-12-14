/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        indo: {
          dark: '#0D2B24',
          surface: '#123830',
          card: '#16433B',
          green: '#007052',
          lightGreen: '#00966C',
          mint: '#5ECDAF',
          mintLight: '#A7F3D0',
          coral: '#E88560',
          coralDark: '#DF7A58',
          coralLight: '#FCE7DF',
        }
      },
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      boxShadow: {
        'glow-mint': '0 0 25px -5px rgba(94, 205, 175, 0.3)',
        'glow-coral': '0 0 25px -5px rgba(232, 133, 96, 0.4)',
        'card-glass': '0 10px 30px -5px rgba(0, 0, 0, 0.3)',
      }
    },
  },
  plugins: [],
}
