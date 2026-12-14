/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#101110',
        charcoal: '#171816',
        graphite: '#343632',
        panel: '#1c1e1c',
        stone: '#E9E4DA',
        warmwhite: '#F5F3ED',
        terracotta: '#B86F50',
        bronze: '#A88D68',
        sage: '#899681',
        muted: '#A5A49E',
        line: 'rgba(233,228,218,0.14)',
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        corm: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
}
