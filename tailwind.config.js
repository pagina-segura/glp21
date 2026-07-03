/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#1F3A2E",
          light: "#2F5344",
          dark: "#152A20",
        },
        sage: {
          DEFAULT: "#8FB79B",
          light: "#C9DFCC",
          soft: "#E4F0E3",
        },
        sand: {
          DEFAULT: "#F6F1E7",
          dark: "#EDE4D3",
        },
        mist: "#F4F5F3",
        stone: "#6B7268",
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Arial",
          "sans-serif",
        ],
      },
      borderRadius: {
        xl2: "1.5rem",
      },
      boxShadow: {
        card: "0 4px 20px rgba(31, 58, 46, 0.08)",
        soft: "0 2px 10px rgba(31, 58, 46, 0.06)",
      },
    },
  },
  plugins: [],
}
