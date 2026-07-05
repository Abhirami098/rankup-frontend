/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gaming: {
          bg: '#0F111A',
          surface: '#1E212B',
          primary: '#00FF9D',
          secondary: '#7B2CBF',
          accent: '#FF0055',
          text: '#E0E1DD',
          muted: '#6C757D'
        }
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', 'sans-serif'],
        display: ['Outfit', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-pattern': 'linear-gradient(to right bottom, rgba(15, 17, 26, 0.9), rgba(30, 33, 43, 0.9))'
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px #00FF9D, 0 0 10px #00FF9D' },
          '100%': { boxShadow: '0 0 20px #00FF9D, 0 0 30px #00FF9D, 0 0 40px #00FF9D' },
        }
      }
    },
  },
  plugins: [],
}
