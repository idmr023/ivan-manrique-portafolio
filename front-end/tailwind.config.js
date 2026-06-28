module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Fondos
        'theme-background': 'var(--color-background)',
        'theme-surface': 'var(--color-surface)',

        // Texto
        'theme-text-primary': 'var(--color-text-primary)',
        'theme-text-secondary': 'var(--color-text-secondary)',

        // Acciones y bordes
        'theme-primary': 'var(--color-primary)',
        'theme-primary-hover': 'var(--color-primary-hover)',
        'theme-border': 'var(--color-border)',
        'theme-muted': 'var(--color-muted)',

        // Colores de estado
        'theme-success': 'var(--color-success)',
        'theme-error': 'var(--color-error)',

        // --- COLORES DE MARCA (Landing Page) ---
        'brand-navy': '#0A192F',
        'brand-navy-light': '#112240',
        'brand-gold': '#C5A059',
        'brand-gold-hover': '#A8863E',
        'brand-cream': '#FAFAFA',
        'brand-charcoal': '#121212',
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['Inter', 'Roboto', 'Helvetica Neue', 'sans-serif'],
      },
    },
  },
  plugins: [],
};