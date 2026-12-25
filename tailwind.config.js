/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: '#070510',
        midnight: '#0c0820',
        violetGlow: '#8b5cf6',
        indigoPulse: '#6366f1',
        cyanMist: '#38bdf8',
        magentaHaze: '#c084fc',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(139, 92, 246, 0.45)',
        glass: '0 8px 32px rgba(7, 5, 16, 0.55)',
      },
    },
  },
  plugins: [],
};
