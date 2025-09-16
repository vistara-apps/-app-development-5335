/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 40%, 98%)',
        accent: 'hsl(30, 95%, 55%)',
        primary: 'hsl(210, 95%, 45%)',
        surface: 'hsl(0, 0%, 100%)',
        'text-primary': 'hsl(210, 35%, 20%)',
        'text-secondary': 'hsl(210, 35%, 40%)',
        dark: {
          bg: 'hsl(220, 13%, 18%)',
          surface: 'hsl(220, 13%, 22%)',
          border: 'hsl(220, 13%, 28%)',
          text: 'hsl(210, 40%, 98%)',
          'text-secondary': 'hsl(215, 20%, 65%)',
        }
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px', 
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 40%, 10%, 0.08)',
        'modal': '0 8px 24px hsla(210, 40%, 10%, 0.12)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}