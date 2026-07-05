/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0f172a',
        secondary: '#1e293b',
        accent: '#3b82f6',
        neon: {
          cyan: '#00f0ff',
          purple: '#b833ff',
          pink: '#ff006e',
          green: '#00ff41',
          yellow: '#ffdd00'
        },
        dark: {
          bg: '#0f172a',
          card: '#1e293b',
          border: '#334155'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'monospace']
      },
      boxShadow: {
        neon: '0 0 10px rgba(0, 240, 255, 0.3)',
        'neon-lg': '0 0 20px rgba(0, 240, 255, 0.5)',
        'neon-purple': '0 0 10px rgba(184, 51, 255, 0.3)',
        'neon-pink': '0 0 10px rgba(255, 0, 110, 0.3)'
      },
      animation: {
        pulse: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        bounce: 'bounce 1s infinite',
        glow: 'glow 2s ease-in-out infinite'
      },
      keyframes: {
        glow: {
          '0%, 100%': { boxShadow: '0 0 10px rgba(0, 240, 255, 0.3)' },
          '50%': { boxShadow: '0 0 20px rgba(0, 240, 255, 0.6)' }
        }
      }
    }
  },
  plugins: [],
}
