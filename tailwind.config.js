/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg:        '#07071a',
        surface:   '#1a1a2e',
        surface2:  '#22223a',
        border:    '#1f1f38',
        accent:    '#7c6af7',
        'accent-hover': '#6a58e5',
        correct:   '#34d399',
        incorrect: '#f87171',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%':       { opacity: '0' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(124,106,247,0)' },
          '50%':       { boxShadow: '0 0 0 4px rgba(124,106,247,0.15)' },
        },
      },
      animation: {
        blink:       'blink 1s step-end infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
