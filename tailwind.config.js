/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'saffron-heritage': '#D9580A',
        'emerald-deep': '#047857',
        'navy-royal': '#161E31',
        'sandstone': '#EFE6D5',
        'gold-antique': '#B8860B',
        'off-white': '#FAF6EE',
        'border-primary': 'var(--border-subtle)',
        'border-secondary': '#E5DCCB',
        'bg-app': 'var(--bg-app)',
        'surface': 'var(--surface)',
        'surface-muted': 'var(--surface-muted)',
        'text-primary': 'var(--text-main)',
        'text-secondary': 'var(--text-muted)',
        'text-tertiary': 'var(--text-tertiary)',
        'accent': 'var(--accent)',
        'accent-light': 'var(--accent-light)',
        'hover-subtle': 'var(--hover-subtle)',
      },
      fontFamily: {
        heritage: ['"Cormorant Garamond"', '"Fraunces"', 'Georgia', 'serif'],
        display: ['"Cormorant Garamond"', '"Plus Jakarta Sans"', 'serif'],
        serif: ['"Cormorant Garamond"', '"Fraunces"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      }
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
