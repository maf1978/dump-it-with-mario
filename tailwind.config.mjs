/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
  theme: {
    extend: {
      colors: {
        mario: {
          black: "#050608",
          ink: "#101215",
          yellow: "#f6b719",
          gold: "#d59b10",
          paper: "#f7f5ef",
        },
      },
      fontFamily: {
        display: ["Impact", "Arial Black", "Inter", "sans-serif"],
        body: ["Inter", "Arial", "sans-serif"],
      },
      boxShadow: {
        glow: "0 22px 60px rgba(0,0,0,.35)",
      },
    },
  },
  plugins: [],
};
