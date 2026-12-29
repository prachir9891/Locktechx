/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#161930',
          navyLight: '#23284A',
          violet: '#5E2CE8',
          violetDark: '#471EC4',
          violetSoft: '#EFEAFF',
          cyan: '#00C4E2',
          cyanDark: '#0099B8',
          cyanSoft: '#E5FAFD',
          surface: '#F7F9FC',
          border: '#E4E9F2',
          muted: '#5A627A',
        },
      },
      fontFamily: {
        heading: ['Manrope', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 4px 24px -4px rgba(22, 25, 48, 0.06), 0 1px 3px rgba(22, 25, 48, 0.04)',
        elevated: '0 20px 44px -12px rgba(22, 25, 48, 0.14), 0 4px 12px rgba(94, 44, 232, 0.08)',
        glow: '0 0 36px -6px rgba(0, 196, 226, 0.28)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #5E2CE8 0%, #00C4E2 100%)',
        'brand-gradient-subtle': 'linear-gradient(135deg, rgba(94, 44, 232, 0.08) 0%, rgba(0, 196, 226, 0.08) 100%)',
        'hero-mesh': 'radial-gradient(at 80% 10%, rgba(0, 196, 226, 0.12) 0px, transparent 50%), radial-gradient(at 15% 20%, rgba(94, 44, 232, 0.10) 0px, transparent 48%)',
      },
    },
  },
  plugins: [],
};
