/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#FFF9EF',
        'ivory-deep': '#F6ECDA',
        'ivory-border': '#E8DAC2',
        surface: '#FFFFFF',
        saffron: '#E99528',
        'saffron-dark': '#CF7E16',
        'saffron-soft': '#FDF2E0',
        maroon: '#7A263A',
        'maroon-dark': '#5E1B2B',
        'maroon-soft': '#F8ECEF',
        gold: '#C6A15B',
        'gold-soft': '#F6EFE0',
        sage: '#71866A',
        'sage-soft': '#EEF3EC',
        ink: '#45372F',
        'ink-light': '#6B5A50',
        'ink-muted': '#8D7C71',
      },
      fontFamily: {
        serif: [
          '"Cormorant Garamond"',
          '"Noto Serif Devanagari"',
          '"Noto Serif Gujarati"',
          'Georgia',
          'serif',
        ],
        sans: [
          '"Plus Jakarta Sans"',
          '"Noto Sans Devanagari"',
          '"Noto Sans Gujarati"',
          'system-ui',
          'sans-serif',
        ],
      },
      boxShadow: {
        soft: '0 8px 30px rgba(69, 55, 47, 0.06)',
        card: '0 4px 20px rgba(69, 55, 47, 0.05)',
        hover: '0 14px 36px rgba(122, 38, 58, 0.09)',
      },
    },
  },
  plugins: [],
}
