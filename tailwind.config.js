/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0B0B0F",
        secondary: "#111118",
        gold: "#C9A96E",
        goldSoft: "#E5D3A3",
        textSecondary: "#A1A1AA",
        borderSubtle: "#27272A",
      },
    },
  },
  plugins: [],
};