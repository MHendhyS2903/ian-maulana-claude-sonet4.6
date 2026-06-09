import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#0D0B09',
        'bg-dark-2': '#111009',
        'bg-surface': '#1C1814',
        'cream': '#F2EAD8',
        'cream-2': '#EDE4CE',
        'gold': '#C9A84C',
        'gold-light': '#E8D5A3',
        'muted': '#8A7E70',
        'text-dark': '#1A1612',
        'border-subtle': '#2E2820',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        script: ['var(--font-script)'],
      },
      letterSpacing: {
        widest2: '0.2em',
      }
    },
  },
  plugins: [],
}
export default config
