/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: {
        brand: {
          ink: 'var(--color-ink)',
          'ink-soft': 'var(--color-ink-soft)',
          surface: 'var(--color-surface)',
          'surface-strong': 'var(--color-surface-strong)',
          accent: 'var(--color-accent)',
          'accent-deep': 'var(--color-accent-deep)',
          outline: 'var(--color-outline)'
        }
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        serif: ['var(--font-serif)']
      },
      boxShadow: {
        soft: 'var(--shadow-soft)'
      },
      borderRadius: {
        shell: 'var(--radius-shell)',
        card: 'var(--radius-card)',
        pill: '999px'
      },
      maxWidth: {
        shell: 'var(--container-shell)'
      },
      spacing: {
        shell: 'var(--container-gutter)',
        section: 'var(--section-space)'
      }
    }
  }
}
