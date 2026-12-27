/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#08090b',
          900: '#0c0e11',
          850: '#101318',
          800: '#161a20',
          700: '#1f252e',
          600: '#2b323d',
        },
        mist: {
          50: '#f2f4f7',
          100: '#e2e6ec',
          300: '#b7bfca',
          500: '#8b95a5',
          600: '#6b7686',
          700: '#525c6b',
        },
        accent: {
          200: '#a5f3fc',
          300: '#7deef7',
          400: '#4be1ef',
          500: '#2ec8dd',
          600: '#1ea3bb',
          700: '#177f96',
        },
        term: {
          300: '#9fe8b5',
          400: '#6fd88a',
          500: '#4cbf6d',
        },
      },
      fontFamily: {
        sans: ['Sora', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
