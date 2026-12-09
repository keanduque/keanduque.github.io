/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [],
  safelist: [
    "text-white",
    "text-orange-400",
    "text-emerald-400",
    "text-cyan-400",
    "text-blue-400",
    "text-purple-400",
    "text-red-400",
  ],
};
