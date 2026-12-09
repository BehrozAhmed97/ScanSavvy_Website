import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          teal: '#16745A',
          'teal-dark': '#105743',
          'teal-light': '#3B9A73',
          coral: '#E66E4A',
          'coral-dark': '#C95235',
          'coral-light': '#F28B68',
        },
        dark: '#18342C',
        gray: {
          50: '#F5F7F2',
          100: '#EDF1EB',
          200: '#DDE4DD',
          300: '#CBD5CD',
          400: '#9BA99F',
          500: '#738278',
          600: '#596A60',
          700: '#3F5248',
          800: '#263A31',
          900: '#172820',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-xl': ['clamp(3.1rem, 6.6vw, 6.25rem)', { lineHeight: '0.99', letterSpacing: '-0.055em' }],
        'display-lg': ['clamp(2.6rem, 5.2vw, 4.7rem)', { lineHeight: '1.02', letterSpacing: '-0.045em' }],
        'display-md': ['clamp(2.15rem, 4vw, 3.5rem)', { lineHeight: '1.08', letterSpacing: '-0.04em' }],
        'display-sm': ['clamp(1.65rem, 3vw, 2.4rem)', { lineHeight: '1.12', letterSpacing: '-0.03em' }],
        'heading-lg': ['clamp(1.45rem, 2.3vw, 2rem)', { lineHeight: '1.18', letterSpacing: '-0.025em' }],
        'heading-md': ['clamp(1.25rem, 1.9vw, 1.55rem)', { lineHeight: '1.25', letterSpacing: '-0.02em' }],
        'heading-sm': ['clamp(1.05rem, 1.45vw, 1.25rem)', { lineHeight: '1.3', letterSpacing: '-0.015em' }],
        'body-lg': ['1.075rem', { lineHeight: '1.55' }],
        'body': ['0.975rem', { lineHeight: '1.55' }],
        'body-sm': ['0.865rem', { lineHeight: '1.45' }],
        'caption': ['0.75rem', { lineHeight: '1.4' }],
      }, 
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
      },
      borderRadius: {
        'brand': '14px',
        'brand-lg': '20px',
        'brand-xl': '28px',
      },
      boxShadow: {
        'brand': '0 12px 34px -18px rgba(24, 52, 44, 0.28), 0 4px 12px -8px rgba(24, 52, 44, 0.14)',
        'brand-lg': '0 22px 58px -22px rgba(24, 52, 44, 0.32), 0 8px 20px -12px rgba(24, 52, 44, 0.16)',
        'coral': '0 14px 28px -15px rgba(230, 110, 74, 0.44)',
      },
      transitionDuration: {
        'brand': '200ms',
        'brand-slow': '300ms',
      },
      transitionTimingFunction: {
        'brand': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
export default config