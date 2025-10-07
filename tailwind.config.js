/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: "15px",
      screens: {
        sm: "640px",
        md: "768px",
        lg: "960px",
        xl: "1280px",
      },
    },
    extend: {
      fontFamily: {
        primary: ["var(--font-jetBrainsMono)", "monospace"], // ✅ fixed
      },
      colors: {
        primary: "#1c1c22",
        accent: {
          DEFAULT: "#48cae4",
          hover: "#03045e",
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
