import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      screens: {
        xs: '475px',
      },
      colors: {
        primary: {
          DEFAULT: '#10B981',
          dark: '#059669',
          light: '#34D399',
        },
        secondary: {
          DEFAULT: '#3B82F6',
          dark: '#2563EB',
          light: '#60A5FA',
        },
        accent: {
          DEFAULT: '#F59E0B',
          dark: '#D97706',
          light: '#FBBF24',
        },
        forest: {
          50: '#1a1f1a',
          100: '#0f1410',
          900: '#0a0f0a',
        },
      },
      backgroundImage: {
        'gradient-hero': 'linear-gradient(135deg, #10B981 0%, #3B82F6 100%)',
        'gradient-card': 'linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(59, 130, 246, 0.05) 100%)',
      },
      backdropBlur: {
        xs: '2px',
        glass: '12px',
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(16, 185, 129, 0.15)',
        'glass-hover': '0 12px 48px 0 rgba(16, 185, 129, 0.25)',
        glow: '0 0 20px rgba(16, 185, 129, 0.4)',
        'glow-sm': '0 0 10px rgba(16, 185, 129, 0.3)',
      },
      animation: {
        float: 'float 60s infinite ease-in-out',
        'float-slow': 'float 80s infinite ease-in-out',
        'float-fast': 'float 40s infinite ease-in-out',
        'bounce-slow': 'bounce 3s infinite',
        'pulse-slow': 'pulse 4s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(30px, -30px) scale(1.1)' },
          '66%': { transform: 'translate(-20px, 20px) scale(0.9)' },
        },
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
