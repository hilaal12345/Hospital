/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
  	extend: {
  		colors: {
  			primaryColor: '#00809D',
  			secondColor: '#F8F3CE',
  			textColor: '#ffffff',
  			blackColor: '#000000'
      },


        keyframes: {
        slide: {
          '0%': { transform: 'translateX(-200%)', opacity: 0 },
          '100%': { transform: 'translateX(0)', opacity: 1 },
        },
      },
      animation: {
        slide: 'slide 1s ease-out',
      },
      
    }
  }	
}