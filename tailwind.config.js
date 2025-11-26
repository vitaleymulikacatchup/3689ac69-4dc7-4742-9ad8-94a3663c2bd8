/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        'brand-purple': '#B565A7',
        'brand-yellow': '#F5D547',
        'brand-light-purple': '#E8B4E0',
        'brand-dark-purple': '#8B4A8C'
      },
      fontFamily: {
        'sans': ['Arial', 'sans-serif']
      },
      backgroundImage: {
        'geometric-pattern': 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23f0f0f0" fill-opacity="0.3"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        'laptop-mockup': 'linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%)'
      }
    }
  },
  plugins: []
}