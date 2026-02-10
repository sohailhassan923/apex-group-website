import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        apex: {
          navy: '#0a1628',
          dark: '#0d1f3c',
          blue: '#1a3a6b',
          accent: '#2563eb',
          gold: '#c9952e',
          'gold-light': '#d4a853',
          silver: '#94a3b8',
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
} satisfies Config
