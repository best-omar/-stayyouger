/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Signature palette — see README > Design Tokens
        ink: '#0B0F1A',        // near-black navy, primary dark background
        void: '#05070C',       // deepest background (hero)
        pearl: '#F7F7F5',      // primary light background
        mist: '#EDEEF1',       // light secondary surface
        slate: {
          650: '#4B5468',
        },
        gold: {
          50:  '#FBF4E4',
          200: '#EAD6A0',
          400: '#D4AF62',
          500: '#C9A24B',     // signature gold accent (from OmarSoft mark)
          600: '#AD8636',
          700: '#8C6A28',
        },
        teal: {
          400: '#2E9C8B',
          500: '#1F7A6C',      // signature teal accent (from OmarSoft mark)
          600: '#15594F',
          700: '#0E3F38',
        },
        navy: {
          500: '#1B3A6B',
          600: '#152E56',
          700: '#0F2140',
          800: '#0A1730',
          900: '#060F20',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
        arDisplay: ['"Aref Ruqaa"', 'serif'],
        arBody: ['"IBM Plex Sans Arabic"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      letterSpacing: {
        widest2: '.3em',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(5, 7, 12, 0.28)',
        goldGlow: '0 0 40px rgba(201, 162, 75, 0.35)',
      },
      backgroundImage: {
        'grain': "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.035'/%3E%3C/svg%3E\")",
      },
      animation: {
        'float-slow': 'float 8s ease-in-out infinite',
        'float-slower': 'float 14s ease-in-out infinite',
        'spin-slow': 'spin 18s linear infinite',
        'cta-pulse': 'ctaPulse 2.6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        ctaPulse: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(201, 162, 75, 0.45)' },
          '50%': { boxShadow: '0 0 0 8px rgba(201, 162, 75, 0)' },
        },
      },
    },
  },
  plugins: [],
}
