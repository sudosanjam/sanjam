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
          bg: '#0F1117',
          surface: '#161922',
          elevated: '#1C202C',
          card: '#181C26',
          border: '#262B38',
          'border-bright': '#374151',
          text: '#F0F2F5',
          muted: '#9BA3B4',
          accent: '#89B4FA',
          'accent-glow': 'rgba(137, 180, 250, 0.15)',
          'accent-dim': '#74A0E8',
          green: '#94E2D5',
          'green-glow': 'rgba(148, 226, 213, 0.15)',
          warning: '#FFB000',
          critical: '#FF4D4D',
        }
      },
      fontFamily: {
        sans: ['Inter', 'IBM Plex Sans', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      boxShadow: {
        'cyan-glow': '0 0 20px -3px rgba(137, 180, 250, 0.25)',
        'cyan-glow-sm': '0 0 10px -2px rgba(137, 180, 250, 0.3)',
        'green-glow': '0 0 15px -3px rgba(148, 226, 213, 0.3)',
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
