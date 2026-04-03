/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Nunito', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        'reading': '680px',
      },
      boxShadow: {
        'card-hover': '0 12px 40px rgba(107, 158, 138, 0.15)',
        'card': '0 4px 16px rgba(107, 158, 138, 0.08)',
      },
      letterSpacing: {
        'heading': '-0.02em',
      },
      colors: {
        // Primary: Soft green (#6B9E8A) — calm, peaceful, healing
        primary: {
          50: '#f2f8f5',
          100: '#dff0e8',
          200: '#c1e2d3',
          300: '#98cdb5',
          400: '#6B9E8A',
          500: '#538272',
          600: '#41685b',
          700: '#36544a',
          800: '#2d443d',
          900: '#263933',
          950: '#131f1b',
        },
        // Secondary: Soft blue (#7BA7C2) — tranquil, safe, trustworthy
        secondary: {
          50: '#f2f7fa',
          100: '#e0edf4',
          200: '#c5dde9',
          300: '#9cc5d9',
          400: '#7BA7C2',
          500: '#5c8da9',
          600: '#4a7390',
          700: '#3e5f77',
          800: '#374f63',
          900: '#314354',
          950: '#1a2530',
        },
        // Accent: Warm cream/sand — soft, inviting, warm
        accent: {
          50: '#fefcf7',
          100: '#fdf8ec',
          200: '#faf0d6',
          300: '#f5e4b8',
          400: '#eed494',
          500: '#e4c06e',
          600: '#d4a64e',
          700: '#b2873d',
          800: '#916c35',
          900: '#77582e',
          950: '#402e17',
        },
        // Warm cream for backgrounds
        gold: {
          300: '#f5ecd8',
          400: '#ede0c4',
          500: '#e2d0a8',
          600: '#d4bc88',
          700: '#c0a26c',
        },
      },
    },
  },
  plugins: [],
};
