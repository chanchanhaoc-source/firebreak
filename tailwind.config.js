/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        mono: ["'IBM Plex Mono'", "'Roboto Mono'", "ui-monospace", "SFMono-Regular", "monospace"]
      },
      boxShadow: {
        hud: "0 0 24px rgba(14, 220, 255, 0.14), inset 0 0 20px rgba(255, 111, 31, 0.04)",
        ember: "0 0 30px rgba(255, 72, 23, 0.34)"
      },
      colors: {
        ember: "#ff5a1f",
        alarm: "#ff2f1f",
        signal: "#16e5ff",
        smoke: "#111419"
      }
    }
  },
  plugins: []
};
