/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'], display: ['Outfit', 'system-ui', 'sans-serif'] },
      colors: {
        bg: 'var(--bg)', alt: 'var(--alt)', card: 'var(--card)', card2: 'var(--card2)', chip: 'var(--chip)',
        line: 'var(--line)', line2: 'var(--line2)', fg: 'var(--fg)', sub: 'var(--sub)', muted: 'var(--muted)',
        ac: 'var(--ac)', btn: '#2563EB', navy: '#1E3A8A', sky: '#60A5FA',
      },
    },
  },
  plugins: [],
};
