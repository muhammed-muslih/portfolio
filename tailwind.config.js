/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          900: "#060d1f",
          800: "#0a0f1e",
          700: "#0c1a35",
          600: "#0d1b35",
          500: "#1B4F72",
        },
        teal: {
          400: "#00c9a7",
          500: "#00b894",
        },
        cyan: {
          400: "#2E86C1",
          500: "#3b82f6",
        },
      },
      fontFamily: {
        display: ["'Syne'", "sans-serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};

