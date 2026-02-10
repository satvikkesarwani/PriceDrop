/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        background: '#0f172a', // slate-950
        surface: '#1e293b', // slate-800
        primary: '#6366f1', // indigo-500
        secondary: '#ec4899', // pink-500
        accent: '#8b5cf6', // violet-500
        success: '#10b981', // emerald-500
        danger: '#ef4444', // red-500
        text: {
          primary: '#f8fafc', // slate-50
          secondary: '#94a3b8', // slate-400
        }
      },
      animation: {
        'gradient': 'gradient 8s linear infinite',
      },
      keyframes: {
        gradient: {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center'
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center'
          },
        },
      },
    },
  },
  plugins: [],
}
