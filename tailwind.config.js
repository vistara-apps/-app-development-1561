/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210 40% 98%)',
        text: 'hsl(214 42% 24%)',
        accent: 'hsl(198 95% 56%)',
        primary: 'hsl(220 89.2% 52%)',
        surface: 'hsl(210 40% 99%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 40%, 12%, 0.08)',
        'modal': '0 8px 24px hsla(210, 40%, 12%, 0.12)',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
    },
  },
  plugins: [],
}