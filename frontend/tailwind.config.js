/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/index.html",
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: [
          'Inter', 'ui-sans-serif', 'system-ui', '-apple-system',
          'Segoe UI', 'Roboto', 'Ubuntu', 'Cantarell', 'Noto Sans',
          'Arial', 'Apple Color Emoji', 'Segoe UI Emoji'
        ],
      },
      colors: {
        'bg-0': '#0a0f1e',
        'bg-1': '#0b1329',
        'bg-2': '#0f172a',
        'card-border': 'rgba(99,102,241,0.25)',
        'card-glow': 'rgba(99,102,241,0.25)',
        muted: '#9ca3af',
        text: '#e5e7eb',
        'accent-1': '#60a5fa',
        'accent-2': '#a78bfa',
        'accent-3': '#10b981',
      },
      animation: {
        pulseLine: 'pulseLine 3.5s ease-in-out infinite',
        badgePulse: 'badgePulse 2.2s ease-in-out infinite',
        fadeIn: 'fadeIn 0.5s ease-in-out',
      },
      keyframes: {
        pulseLine: {
          '0%, 100%': { opacity: '0.45' },
          '50%': { opacity: '1' }
        },
        badgePulse: {
          '0%, 100%': { boxShadow: '0 0 10px var(--glow)' },
          '50%': { boxShadow: '0 0 20px var(--glow)' }
        },
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        }
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
};
