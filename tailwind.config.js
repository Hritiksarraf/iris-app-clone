/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,tsx}', './components/**/*.{js,ts,tsx}'],

  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      fontFamily: {
        'inter': ['Inter_Regular'],
        'inter-semibold': ['Inter_SemiBold'],
        'inter-bold': ['Inter_Bold'],
        'inter-extrabold': ['Inter_ExtraBold'], // <-- This is the magic one!
      },
    },
  },
  plugins: [],
};
