/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#08060d',
        night: '#100b1c',
        plum: '#1a0f2e',
        neon: '#ff3d9a',
        violet: '#9b5cf6',
        gold: '#e8c47a',
      },
      fontFamily: {
        display: ['Space Grotesk', 'sans-serif'],
        body: ['DM Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      boxShadow: {
        glow: '0 0 60px -12px rgba(255,61,154,0.55)',
        violet: '0 0 50px -12px rgba(155,92,246,0.6)',
        soft: '0 24px 70px -30px rgba(0,0,0,0.9)',
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        pulseSlow: 'pulseSlow 4s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        pulseSlow: { '0%,100%': { opacity: '0.45' }, '50%': { opacity: '0.8' } },
        shimmer: { '0%': { backgroundPosition: '200% 0' }, '100%': { backgroundPosition: '-200% 0' } },
      },
    },
  },
  plugins: [],
}
