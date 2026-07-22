/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          'monospace',
        ],
        sans: ['Inter', 'system-ui', 'Avenir', 'Helvetica', 'Arial', 'sans-serif'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(99,102,241,0.25), 0 18px 50px -18px rgba(99,102,241,0.55)',
        'glow-amber': '0 0 0 1px rgba(234,179,8,0.25), 0 18px 50px -18px rgba(234,179,8,0.55)',
      },
      animation: {
        typing: 'typing 2.4s steps(30, end) 0.3s both, blink 0.9s step-end infinite',
        float: 'float 7s ease-in-out infinite',
        'fade-up': 'fade-up 0.7s ease-out both',
      },
      keyframes: {
        typing: {
          from: { width: '0' },
          to: { width: '100%' },
        },
        blink: {
          'from, to': { 'border-right-color': 'transparent' },
          '50%': { 'border-right-color': '#eab308' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
}
