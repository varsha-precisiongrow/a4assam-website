/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        greenola: "#2f6f44",
      },
      fontFamily: {
        merriweather: ["Merriweather", "serif"],
        playfair: ["Playfair Display", "serif"],
        lora: ["Lora", "serif"],
      },

      // ✅ MOVE THESE HERE

       keyframes: {
       run: {
          "0%": { transform: "translateX(100vw)" },   // start off-screen right
          "100%": { transform: "translateX(-250px)" } // move to left off-screen
        },
      },
      animation: {
        run: "run 8s linear infinite" // adjust 8s for speed
      },
    },
  },
  plugins: [],
};
