/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // ── Wine-red editorial palette (matches the Canva theme) ──
        // `ink` is kept as the token name but now resolves to deep wine,
        // so the whole UI re-themes without touching every component.
        ink: {
          DEFAULT: '#6d1116', // wine red — primary surface
          soft: '#7c151b',
          800: '#590d11',
        },
        wine: {
          DEFAULT: '#6d1116',
          deep: '#530a0e',
          soft: '#7c151b',
          line: '#9c2f33', // hairline / frame red
        },
        cream: {
          DEFAULT: '#f8f0cf', // warm butter cream
          soft: '#efe2b6',
        },
        sand: '#e9dcae',
        // Warm dusty-rose mid tones — legible on BOTH wine and cream
        stone: {
          400: '#d3a99b',
          500: '#b9897b',
          600: '#9a6457',
        },
        // Accent — antique gold (luxe on wine, warm on cream)
        terra: {
          DEFAULT: '#c39433',
          light: '#d8ad4e',
          deep: '#a87c22',
          glow: '#ecd58a',
        },
      },
      fontFamily: {
        // Section/display headings — high-contrast italic serif
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        // The big flowing word ("Creative", accents)
        script: ['"Great Vibes"', 'cursive'],
        // Body + UI
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
        // Tracked uppercase labels (also Montserrat to match Canva)
        mono: ['Montserrat', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.02em',
        widest: '0.28em',
      },
      maxWidth: {
        prose: '60ch',
      },
      transitionTimingFunction: {
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 30s linear infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) both',
      },
    },
  },
  plugins: [],
}
