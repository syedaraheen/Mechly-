/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        mechly: {
          50: '#E0F2FE',   // Light Blue (Section Backgrounds)
          100: '#BAE6FD',  // Soft Sky Blue (Highlights)
          200: '#7DD3FC',  // Medium Sky Blue
          300: '#60A5FA',  // Soft Sky Blue (Icon backgrounds)
          400: '#3B82F6',  // Medium Blue
          500: '#2563EB',  // Accent Blue (Gradient End / Call to Action)
          600: '#1D4ED8',  // Dark Blue
          700: '#1E3A8A',  // Primary Blue (Hero Background / Gradient Start)
          800: '#1E40AF',  // Deep Blue
          900: '#0F172A',  // Neutral Dark (Text on Blue)
        },
        emergency: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        brand: ['Pacifico', 'cursive'],
        display: ['Noto Serif Display', 'serif'],
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'gradient-blue': 'linear-gradient(to right, #1E3A8A, #2563EB)',
        'gradient-blue-light': 'linear-gradient(to bottom right, #E0F2FE, #BAE6FD, #7DD3FC)',
        'gradient-blue-dark': 'linear-gradient(to bottom right, #1E3A8A, #1D4ED8, #2563EB)',
        'gradient-hero': 'linear-gradient(to right, #1E3A8A, #2563EB)',
      }
    },
  },
  plugins: [],
} 