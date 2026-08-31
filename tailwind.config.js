/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: '#080A0F',
          surface: '#0D1117',
          elevated: '#111820',
          card: '#131B26',
          border: '#1F2937',
          'border-bright': '#374151',
          text: '#E6EDF3',
          muted: '#8B949E',
          accent: '#00D9FF',
          'accent-glow': 'rgba(0, 217, 255, 0.15)',
          'accent-dim': '#0099b8',
          green: '#00E676',
          'green-glow': 'rgba(0, 230, 118, 0.15)',
          warning: '#FFB000',
          critical: '#FF4D4D',
        }
      },
      fontFamily: {
        sans: ['Inter', 'IBM Plex Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'cyan-glow': '0 0 20px -3px rgba(0, 217, 255, 0.25)',
        'cyan-glow-sm': '0 0 10px -2px rgba(0, 217, 255, 0.3)',
        'green-glow': '0 0 15px -3px rgba(0, 230, 118, 0.3)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'blink': 'blink 1s step-start infinite',
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: 1 },
          '50%': { opacity: 0 },
        }
      }
    },
  },
  plugins: [],
}
