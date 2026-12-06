/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      // Editorial dark theme (European studio style): near-black everywhere,
      // sections split by hairlines, soft white type, monochrome.
      // Token names are kept: canvas = page, panel = raised surfaces,
      // line = hairlines, ink = text (primary brightest), navy = pure black.
      colors: {
        canvas: {
          DEFAULT: '#0A0A0A',
          raised: '#0F0F0F',
          surface: '#161616',
        },
        panel: {
          DEFAULT: '#111111',
          raised: '#141414',
          elevated: '#1A1A1A',
        },
        line: {
          DEFAULT: '#242424',
          soft: '#3A3A3A',
        },
        ink: {
          primary: '#F5F5F5',
          bright: '#FFFFFF',
          secondary: '#B5B5B5',
          body: '#B5B5B5',
          label: '#8C8C8C',
          muted: '#8C8C8C',
          faint: '#7A7A7A',
          ghost: '#4A4A4A',
        },
        // Monochrome: the "accent" is the soft white itself. Colour is reserved
        // for status (availability dots), nothing decorative.
        accent: {
          DEFAULT: '#F2F2F2',
          text: '#F2F2F2',
          deep: '#FFFFFF',
          bright: '#F2F2F2',
          soft: '#161616',
        },
        navy: {
          DEFAULT: '#0A0A0A',
          deep: '#000000',
          line: '#1F1F1F',
        },
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'sans-serif'],
        display: ['Inter Tight', 'IBM Plex Sans', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
      letterSpacing: {
        label: '0.18em',
        brand: '0.32em',
        overline: '0.28em',
        nav: '2.5px',
        'section-label': '3px',
        button: '2px',
        'mono-link': '1.5px',
        'metric-label': '2px',
        'tech-tag': '0.8px',
      },
      borderRadius: {
        card: '12px',
        btn: '8px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(28, 25, 23, 0.06), 0 2px 6px rgba(28, 25, 23, 0.08)',
        'card-hover': '0 4px 8px rgba(28, 25, 23, 0.06), 0 16px 36px rgba(28, 25, 23, 0.14)',
        float: '0 24px 64px rgba(28, 25, 23, 0.22)',
      },
      maxWidth: {
        page: '1440px',
      },
      spacing: {
        section: '64px',
        gutter: '40px',
      },
    },
  },
  plugins: [],
};
