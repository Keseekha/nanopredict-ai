/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#041f17',
          900: '#062f23',
          800: '#0b4433',
          700: '#0e5a43',
          600: '#0f7657',
        },
        emeraldBrand: {
          50: '#ecfdf5',
          100: '#d1fae5',
          200: '#a7f3d0',
          300: '#6ee7b7',
          400: '#34d399',
          500: '#10b981',
          600: '#059669',
          700: '#047857',
        },
        canvas: '#f4f8f6',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(6, 47, 35, 0.04), 0 8px 24px -12px rgba(6, 47, 35, 0.08)',
        cardHover: '0 4px 12px rgba(6, 47, 35, 0.07), 0 18px 34px -14px rgba(6, 47, 35, 0.14)',
        glow: '0 0 0 1px rgba(16, 185, 129, 0.2), 0 10px 28px -8px rgba(16, 185, 129, 0.25)',
      },
    },
  },
  plugins: [],
};
