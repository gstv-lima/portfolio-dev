/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#06080b',
          900: '#0a0d12',
          850: '#0e1218',
          800: '#131820',
          700: '#1b212b',
          600: '#28303c',
        },
        ink: {
          DEFAULT: '#e6ebf2',
          muted: '#96a1b1',
          faint: '#5e6a7a',
        },
        accent: {
          DEFAULT: '#3ddc97',
          soft: '#7ff0c0',
          deep: '#12a06a',
        },
        signal: {
          DEFAULT: '#5eb0ef',
          soft: '#9ecdf7',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(61,220,151,0.20), 0 8px 40px -12px rgba(61,220,151,0.35)',
        card: '0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 50px -30px rgba(0,0,0,0.9)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
