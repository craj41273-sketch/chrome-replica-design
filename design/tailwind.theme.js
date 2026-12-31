// Tailwind theme mapping for tokens.json / tokens.css.
// Components use bg-surface text-muted, never raw hex.
module.exports = {
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-raised': 'var(--surface-raised)',
        border: 'var(--border)',
        'border-input': 'var(--border-input)',
        text: 'var(--text)',
        'text-muted': 'var(--text-muted)',
        accent: 'var(--accent)',
        'on-accent': 'var(--on-accent)',
        danger: 'var(--danger)',
        success: 'var(--success)',
        warning: 'var(--warning)',
      },
      fontFamily: {
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      fontSize: {
        xs: ['var(--text-xs)', { lineHeight: 'var(--leading-xs)', fontWeight: 'var(--weight-xs)' }],
        sm: ['var(--text-sm)', { lineHeight: 'var(--leading-sm)' }],
        base: ['var(--text-base)', { lineHeight: 'var(--leading-base)' }],
        lg: ['var(--text-lg)', { lineHeight: 'var(--leading-lg)', fontWeight: 'var(--weight-lg)' }],
        xl: ['var(--text-xl)', { lineHeight: 'var(--leading-xl)', fontWeight: 'var(--weight-xl)' }],
        display: ['var(--text-display)', { lineHeight: 'var(--leading-display)', fontWeight: 'var(--weight-display)' }],
      },
      spacing: {
        0: 'var(--space-0)', 1: 'var(--space-1)', 2: 'var(--space-2)',
        3: 'var(--space-3)', 4: 'var(--space-4)', 6: 'var(--space-6)',
        8: 'var(--space-8)', 12: 'var(--space-12)', 16: 'var(--space-16)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)', md: 'var(--radius-md)', lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)', pill: 'var(--radius-pill)',
      },
      boxShadow: { card: 'var(--shadow-card)', pop: 'var(--shadow-pop)' },
      transitionDuration: { fast: 'var(--motion-fast)', base: 'var(--motion-base)' },
      transitionTimingFunction: { ease: 'var(--motion-ease)' },
      maxWidth: { content: 'var(--layout-max-content)' },
      width: { panel: 'var(--layout-side-panel-width)' },
      height: {
        tabs: 'var(--layout-tab-strip-height)',
        toolbar: 'var(--layout-toolbar-height)',
        omnibox: 'var(--layout-omnibox-height)',
      },
    },
  },
};
