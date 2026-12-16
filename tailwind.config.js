/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "monospace"],
      },
      colors: {
        lab: {
          bg: "#060913",
          surface: "#0b1121",
          card: "#10182e",
          border: "#1f2a44",
          cyan: "#22d3ee",
          emerald: "#34d399",
          indigo: "#818cf8",
        },
      },
    },
  },
  plugins: [],
};
