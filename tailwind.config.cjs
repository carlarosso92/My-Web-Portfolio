module.exports = {
  content: ['./index.html', './js/**/*.js'],
  theme: {
    extend: {
      colors: {
        obsidian: '#0D0B12',
        surface: '#15111F',
        surfaceAlt: '#1B1628',
        ink: '#F3EEF8',
        muted: '#A89BB9',
        lilacLight: '#D4B5FF',
        lilac: '#C49BFF',
        violetDeep: '#6D3FD1',
        neonCyan: '#2CE6E0',
        neonMagenta: '#FF2E97',
      },
      fontFamily: {
        sans: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
};
