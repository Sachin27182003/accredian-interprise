import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0056D2", // The deep Accredian blue
          light: "#EAF2FF",   // Soft blue background used in segments
          dark: "#0043A8",    // Hover state blue
        },
        surface: {
          50: "#F8F9FA",      // Very light gray for section backgrounds
          100: "#F3F4F6",     // Slightly darker border/divider gray
        }
      },
    },
  },
  plugins: [],
};
export default config;