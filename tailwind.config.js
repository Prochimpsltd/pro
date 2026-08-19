/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette derived from the ProChimps logo
        brand: {
          orange: "#F26A2E",   // primary coral-orange
          amber: "#F9A03F",     // secondary amber
          red: "#EF4B3C",       // gradient start
          ink: "#2C3E4A",       // dark slate (wordmark)
          inkdark: "#22303A",
          muted: "#5B6B76",
          cream: "#FBF7F2",
          line: "#E9E2D9",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 3px rgba(20,30,40,.06), 0 6px 20px rgba(20,30,40,.06)",
        hover: "0 8px 30px rgba(20,30,40,.14)",
      },
      maxWidth: {
        container: "1280px",
      },
    },
  },
  plugins: [],
};
