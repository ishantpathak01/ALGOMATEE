/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class", // Enable dark mode
  theme: {
    extend: {
      colors: {
        black_A: "#06080F",
        black_B: "#0B1020",
        // Cool ink-tinted neutral scale shared by every surface in the platform
        gray: {
          50: "#F5F7FB",
          100: "#E8ECF4",
          200: "#CDD4E2",
          300: "#A9B3C7",
          400: "#8590A8",
          500: "#5E6983",
          600: "#3E4862",
          700: "#283149",
          800: "#161D2F",
          900: "#0E1422",
          950: "#080C16",
        },
        ink: {
          DEFAULT: "#06080F",
          900: "#080C16",
          800: "#0B1020",
          700: "#101729",
          600: "#151D33",
        },
        line: {
          DEFAULT: "rgba(148, 163, 196, 0.12)",
          strong: "rgba(148, 163, 196, 0.22)",
        },
        brand: {
          DEFAULT: "#4F7BFF",
          50: "#EEF2FF",
          300: "#93AEFF",
          400: "#6E92FF",
          500: "#4F7BFF",
          600: "#3B63E6",
          700: "#2E4FBF",
        },
        signal: {
          DEFAULT: "#2DD4BF",
          400: "#2DD4BF",
          500: "#14B8A6",
        },
      },
      fontFamily: {
        roboto: ["Inter", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["'Space Grotesk'", "Inter", "sans-serif"],
        teko: ["Teko", "sans-serif"],
      },
      fontSize: {
        xsm: "13px",
      },
      width: {
        120: "600px",
      },
      height: {
        120: "550px",
      },
      boxShadow: {
        panel: "0 1px 0 0 rgba(255,255,255,0.04) inset, 0 20px 40px -24px rgba(0,0,0,0.6)",
        glow: "0 0 0 1px rgba(79,123,255,0.35), 0 8px 24px -8px rgba(79,123,255,0.45)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.45s cubic-bezier(0.22, 1, 0.36, 1) both",
      },
    },
  },
  plugins: [],
};
