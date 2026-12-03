/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#080D18',
          secondary: '#101827',
          card: '#131F32',
        },
        accent: {
          primary: '#4F8CFF',
          secondary: '#38BDF8',
        },
        text: {
          primary: '#F8FAFC',
          secondary: '#94A3B8',
        },
        border: {
          subtle: '#263449',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(0, 0, 0, 0.35), 0 12px 32px -12px rgba(2, 6, 23, 0.65)',
        accent: '0 0 0 1px rgba(79, 140, 255, 0.28), 0 10px 30px -10px rgba(79, 140, 255, 0.25)',
      },
    },
  },
  plugins: [],
};
