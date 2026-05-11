import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary:  '#0066CC',
        accent:   '#FFB900',
        success:  '#22C55E',
        danger:   '#EF4444',
        bg:       '#F8FAFF',
        surface:  '#FFFFFF',
        text:     '#0F172A',
        muted:    '#64748B',
        border:   '#E5EAF3',
        sidebar:  '#0A1628',
      },
      fontFamily: {
        primary: ['Inter', 'sans-serif'],
        sans:    ['Inter', 'sans-serif'],
        mono:    ['JetBrains Mono', 'Cascadia Code', 'Fira Code', 'monospace'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
      },
      boxShadow: {
        card:       '0 2px 12px rgba(0,0,0,0.06), 0 1px 3px rgba(0,0,0,0.04)',
        'card-hover': '0 8px 24px rgba(0,0,0,0.10), 0 2px 6px rgba(0,0,0,0.06)',
        glow:       '0 0 20px rgba(0,102,204,0.25)',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}

export default config
