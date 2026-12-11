import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Oranjgrade house style (ADR-0007). Text is not a surface, so these sit
      // outside the four-step ramp: `ink` for body copy, `muted` for small print.
      colors: {
        ink: '#1A1208',
        muted: '#4A3520',
      },
      // The system UI stack: no webfont to load, native on every platform.
      fontFamily: {
        sans: ['system-ui', '-apple-system', '"Segoe UI"', 'Roboto', '"Helvetica Neue"', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
