
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        main: 'var(--bg-main)',
        surface: 'var(--bg-surface)',
        primary: 'var(--primary)',
        secondary: 'var(--secondary)',
        accent: 'var(--accent)',
        ink: 'var(--text-main)',
        muted: 'var(--text-muted)',
        line: 'var(--border-color)',
      },
    },
  },
}
