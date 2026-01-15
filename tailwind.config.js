
module.exports = {
  theme: {
    extend: {
      colors: {
        blue: {
          DEFAULT: '#3b6cff',
          glow: 'rgba(59, 108, 255, 0.4)',
        },
        purple: {
          DEFAULT: '#8b5cf6',
          glow: 'rgba(139, 92, 246, 0.4)',
        },
        dark: {
          900: '#05070d',
          800: '#0a0f1f',
          700: '#0f172a',
          600: '#111827',
        },
        glass: {
          100: 'rgba(255, 255, 255, 0.08)',
          200: 'rgba(255, 255, 255, 0.06)',
          300: 'rgba(255, 255, 255, 0.04)',
        }
      },
      backgroundImage: {
        'hero-gradient': 'radial-gradient(circle at 50% 50%, #0a0f1f 0%, #05070d 100%)',
        'neon-gradient': 'linear-gradient(90deg, #3b6cff 0%, #8b5cf6 50%, #3b6cff 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
}
