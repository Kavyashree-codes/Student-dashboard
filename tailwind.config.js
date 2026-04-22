/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0062a6',
          container: '#66affe',
          dim: '#005592',
        },
        secondary: {
          DEFAULT: '#006e40',
          container: '#91f8b8',
          dim: '#006038',
        },
        tertiary: {
          DEFAULT: '#4653c3',
          container: '#7784f7',
          dim: '#3946b7',
        },
        surface: {
          DEFAULT: '#f7fafc',
          bright: '#f7fafc',
          dim: '#d2dbe0',
          container: {
            lowest: '#ffffff',
            low: '#eff4f7',
            DEFAULT: '#e8eff2',
            high: '#e2e9ed',
            highest: '#dbe4e8',
          }
        },
        on: {
          surface: {
            DEFAULT: '#2b3437',
            variant: '#576064',
          },
          primary: {
            DEFAULT: '#f7f9ff',
            container: '#002e52',
          },
          secondary: {
            DEFAULT: '#e7ffeb',
            container: '#005e37',
          }
        },
        outline: {
          DEFAULT: '#737c80',
          variant: '#aab3b7',
        }
      },
      fontFamily: {
        display: ['Manrope', 'sans-serif'],
        sans: ['Public Sans', 'sans-serif'],
      },
      borderRadius: {
        'xl': '1.5rem',
        'md': '0.75rem',
      },
      boxShadow: {
        'ambient': '0 0 60px 0 rgba(43, 52, 55, 0.06)',
      },
      backdropBlur: {
        'xl': '20px',
      }
    },
  },
  plugins: [],
}
