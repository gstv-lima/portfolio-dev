/** @type {import('tailwindcss').Config} */

/** Lê um token RGB definido em src/index.css preservando o modificador de opacidade. */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: token('bg-950'),
          900: token('bg-900'),
          850: token('bg-850'),
          800: token('bg-800'),
          700: token('bg-700'),
          600: token('bg-600'),
        },
        ink: {
          DEFAULT: token('ink'),
          muted: token('ink-muted'),
          faint: token('ink-faint'),
        },
        accent: {
          DEFAULT: token('accent'),
          soft: token('accent-soft'),
          deep: token('accent-deep'),
        },
        signal: {
          DEFAULT: token('signal'),
          soft: token('signal-soft'),
        },
        /**
         * Cor das bordas e preenchimentos sutis. Branca no tema escuro,
         * quase preta no claro — por isso `border-hair/[0.07]` funciona nos dois.
         */
        hair: token('hair'),
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        card: 'var(--shadow-card)',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
