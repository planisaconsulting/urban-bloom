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
        signature: {
          DEFAULT: '#99d5cd',
          50: '#e6f5f3',
          100: '#ccebe7',
          200: '#99d5cd',
          300: '#7ac4ba',
          400: '#66b8ad',
          500: '#99d5cd',
          600: '#7ac4ba',
          700: '#5bb3a7',
          800: '#4a9a8f',
          900: '#3a7d74',
        },
        background: {
          DEFAULT: '#E3E2DC',
          50: '#f9f9f8',
          100: '#f5f5f2',
          200: '#E3E2DC',
          300: '#d4d3cb',
          400: '#c5c4ba',
        },
      },
    },
  },
  plugins: [],
}
export default config

