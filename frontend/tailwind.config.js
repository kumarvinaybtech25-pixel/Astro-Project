/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: {
          50: '#FAF8F3',
          100: '#F5F0E6', // Base Warm Sand
          200: '#ECE4D4',
          300: '#DFD4BE',
          400: '#CFBF9F',
        },
        terracotta: {
          50: '#FDF6F2',
          100: '#F9ECE5',
          200: '#F3D5C7',
          300: '#EABAA5',
          400: '#DF8B69',
          500: '#C85A32', // Rich Terracotta
          600: '#B64A22',
          700: '#9A3A17',
          800: '#7E3015',
        },
        saffron: {
          50: '#FEF9EE',
          100: '#FDF1D5',
          200: '#FAE1A7',
          300: '#F5CE73',
          400: '#F0BC49',
          500: '#E5A93C', // Saffron Gold
          600: '#D48B28',
          700: '#B06B1A',
        },
        charcoal: {
          50: '#F6F5F8',
          100: '#ECEAEF',
          500: '#7E7688',
          700: '#484152',
          800: '#2F2936',
          900: '#1D1823', // Deep text
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
      },
      boxShadow: {
        'floating': '0 12px 36px -4px rgba(184, 74, 34, 0.08), 0 4px 16px -2px rgba(0, 0, 0, 0.04)',
        'floating-lg': '0 20px 48px -8px rgba(184, 74, 34, 0.12), 0 8px 24px -4px rgba(0, 0, 0, 0.06)',
        'soft': '0 4px 20px rgba(0, 0, 0, 0.05)',
        'glow-terracotta': '0 0 25px rgba(200, 90, 50, 0.3)',
        'glow-saffron': '0 0 25px rgba(229, 169, 60, 0.3)',
      },
    },
  },
  plugins: [],
}
