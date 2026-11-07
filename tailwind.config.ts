import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      screens: { xs: '475px' },
      colors: {
        ink: { DEFAULT: '#0E1B4D', 80: '#2B3869', 60: '#58638C', 40: '#8890AE', 20: '#C3C8D9' },
        taxi: { DEFAULT: '#FFC800', deep: '#E0AE00', soft: '#FFF3C2' },
        signal: { DEFAULT: '#E5322D', soft: '#FDE7E6' },
        leaf: { DEFAULT: '#1E9E5A', soft: '#DDF3E6' },
        cloud: '#F3F5FB',
        line: '#DCE0EC',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        stamp: '4px 4px 0 0 #0E1B4D',
        'stamp-sm': '2px 2px 0 0 #0E1B4D',
      },
      keyframes: {
        settle: {
          '0%': { transform: 'translateY(-28px) rotate(-6deg)', opacity: '0' },
          '60%': { transform: 'translateY(4px) rotate(-1deg)', opacity: '1' },
          '100%': { transform: 'translateY(0) rotate(-2deg)', opacity: '1' },
        },
        thump: {
          '0%': { transform: 'scale(2.2) rotate(-14deg)', opacity: '0' },
          '55%': { transform: 'scale(0.92) rotate(-14deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(-14deg)', opacity: '1' },
        },
        sheet: {
          '0%': { transform: 'translateY(100%)' },
          '100%': { transform: 'translateY(0)' },
        },
      },
      animation: {
        settle: 'settle .7s cubic-bezier(.2,.8,.3,1) both',
        thump: 'thump .35s cubic-bezier(.3,1.4,.5,1) both',
        sheet: 'sheet .28s cubic-bezier(.2,.8,.3,1) both',
      },
    },
  },
  plugins: [],
};

export default config;
