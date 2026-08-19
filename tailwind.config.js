/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
 
    // Or if using `src` directory:
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors:{
       lightHover:"#fcf4ff",
       darkHover:"#2a004a",
       darkTheme:"#11001F",
      },
      fontFamily:{
        Outfit:['Outfit', 'sans-serif'],
        Ovo:['Ovo', 'serif'],
      },
      boxShadow:{
        'custom': '0 4px 6px rgba(0, 0, 0, 0.1)',
      },
      gridTemplateColumns: {
        '4': 'repeat(4, minmax(0, 1fr))',
        'auto': 'repeat(auto-fit, minmax(200px, 1fr))',
      },
    },
  },
  darkMode:"selector",
  plugins: [],
}