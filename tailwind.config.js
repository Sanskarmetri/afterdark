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
        twinkle: 'twinkle 4.5s ease-in-out infinite',
        mistDrift: 'mistDrift 22s ease-in-out infinite',
        sunGlow: 'sunGlow 9s ease-in-out infinite',
        birdGlide: 'birdGlide 16s linear infinite',
        slowSway: 'slowSway 12s ease-in-out infinite',
      },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        pulseSlow: { '0%,100%': { opacity: '0.45' }, '50%': { opacity: '0.8' } },
        shimmer: { '0%': { backgroundPosition: '200% 0' }, '100%': { backgroundPosition: '-200% 0' } },
        twinkle: { '0%,100%': { opacity: '0.22' }, '50%': { opacity: '0.95' } },
        mistDrift: {
          '0%,100%': { transform: 'translateX(-5%) scaleY(1)', opacity: '0.5' },
          '50%': { transform: 'translateX(5%) scaleY(1.12)', opacity: '0.8' },
        },
        sunGlow: {
          '0%,100%': { transform: 'scale(1)', filter: 'brightness(1)' },
          '50%': { transform: 'scale(1.055)', filter: 'brightness(1.12)' },
        },
        birdGlide: {
          '0%': { transform: 'translate3d(0,0,0)' },
          '50%': { transform: 'translate3d(46px,-18px,0)' },
          '100%': { transform: 'translate3d(0,0,0)' },
        },
        slowSway: { '0%,100%': { transform: 'rotate(-1.5deg)' }, '50%': { transform: 'rotate(1.5deg)' } },
      },
    },
  },
  plugins: [],
}
