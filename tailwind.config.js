/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        bg: "#F7F8FA",
        surface: "#FFFFFF",
        ink: "#1C2430",
        "ink-soft": "#5B6472",
        "ink-faint": "#8A93A1",
        border: "#E3E7ED",
        accent: "#2F6FED",
        "accent-dark": "#1F4FBD",
        "accent-soft": "#EAF1FE",
        panel: "#15202B",
        "panel-soft": "#223040",
        "panel-ink": "#C9D3DE",
        success: "#1B8A5A",
        "success-soft": "#E4F5EC",
        warning: "#C27803",
        "warning-soft": "#FCF1DC",
        danger: "#D23B3B",
        "danger-soft": "#FBE7E7",
        info: "#2F6FED",
        "info-soft": "#EAF1FE",
      },
      fontFamily: {
        sans: ["Inter_400Regular", "sans-serif"],
        medium: ["Inter_500Medium", "sans-serif"],
        semibold: ["Inter_600SemiBold", "sans-serif"],
        bold: ["Inter_700Bold", "sans-serif"],
      },
    },
  },
  plugins: [],
};
