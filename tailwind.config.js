export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        head: ['"Instrument Serif"', 'Georgia', 'serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        body: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        /* Strict editorial palette (NO gradients, solid-only). */
        canvas: '#F4F2EC',
        bg: '#F4F2EC',
        surface: '#F4F2EC',

        obsidian: '#141613',
        navy: '#141613',
        navy2: '#0E100D',

        ink: '#1A1D18',

        avocado: '#3A4D39',
        siger: '#3A4D39',

        terracotta: '#B85D3B',
        goldDeep: '#B85D3B',

        /* Lines */
        hairline: 'rgba(26, 29, 24, 0.15)',
        lineDark: 'rgba(244, 242, 236, 0.15)',

        /* Micro text */
        micro: 'rgba(26, 29, 24, 0.55)',
      },
    },
  },
}
