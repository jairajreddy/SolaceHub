/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {

      animation: {
        slideLeft: "slideLeft 1s ease-out forwards",
        slideLeftDelay: "slideLeft 1.3s ease-out forwards",
        slideLeftDelay2: "slideLeft 1.6s ease-out forwards",
        fadePop: "fadePop 1.2s ease-out forwards",
        floatBrain: "floatBrain 6s ease-in-out infinite",
        spinOrbit: "spinOrbit 20s linear infinite",
        spinOrbitReverse: "spinOrbitReverse 28s linear infinite",
        fadeUp: "fadeUp 0.8s ease-out forwards",
        floatSlow: "floatSlow 6s ease-in-out infinite",
        glowPulse: "glowPulse 3s ease-in-out infinite",
      },

      keyframes: {

        slideLeft: {
          "0%": { opacity: "0", transform: "translateX(-80px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },

        fadePop: {
          "0%": { opacity: "0", transform: "scale(0.7)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },

        floatBrain: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },

        spinOrbit: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },

        spinOrbitReverse: {
          "0%": { transform: "rotate(360deg)" },
          "100%": { transform: "rotate(0deg)" },
        fadeUp: {
    "0%": { opacity: "0", transform: "translateY(40px)" },
    "100%": { opacity: "1", transform: "translateY(0)" },
  },

  floatSlow: {
    "0%,100%": { transform: "translateY(0px)" },
    "50%": { transform: "translateY(-8px)" },
  },

  glowPulse: {
    "0%,100%": { boxShadow: "0 0 20px rgba(16,185,129,0.3)" },
    "50%": { boxShadow: "0 0 40px rgba(16,185,129,0.7)" },
  },
}

        },
      },
    },
  
  plugins: [],
};
