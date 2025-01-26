/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}"],
  theme: {
    extend: {
      colors: {
        logo001: "#754C05",
        logo002: "#8D5F06",
        logo003: "#B38208",
        logo004: "#B7850C",
        logo005: "#C59A1C",
        logo006: "#D58F0C",
        logo007: "#E8BB19",
        primary001: "#675CFF",
        primary002: "#39B6BE",
        primary003: "#2EB0E1",
        primary004: "#D9D9D9",
        secondary001: "#ED3BA4",
        secondary002: "#EE6F60",
        secondary003: "#6E55BE",
        secondary004: "#4B34A6",
        basePurple: "#BBC2F7",
        button001: "#114848",
        button002: "#1C4384",
        gradientStart: "#3b82f6",
        gradientEnd: "#1e40af",
      },
      backgroundImage: {
        primaryGd:
          "  linear-gradient(353.32deg, #21DFEB 2.63%, #35BDF0 39.09%, #5692FA 79.5%, #675CFF 100.88%)",
        primaryGd002:
          " linear-gradient(355.59deg, rgba(122, 135, 240, 0.51) 49.25%, rgba(255, 255, 255, 0.1173) 165.78%)",
        disabledGd: "linear-gradient(0deg, #8f9696, #8f9696)",
        secondaryGd:
          "linear-gradient(357.04deg, #ED3BA4 -54.79%, #EE6F60 -50.68%, #6E55BE 26.61%, #4B34A6 66.91%, #E46B44 98.83%)",
        lightburst:
          "radial-gradient(circle, rgba(255,255,255,0.3) 0%, rgba(0,0,0,0) 70%), repeating-conic-gradient(from 0deg at center, rgba(255,255,255,0.1) 0deg, rgba(255,255,255,0.1) 10deg, rgba(0,0,0,0) 10deg, rgba(0,0,0,0) 20deg)",
        buttonGd001:
          "linear-gradient(180deg, #4FB7D4 0%, #308F8F 20.83%, #145959 94.27%)",
        buttonGd002: "linear-gradient(180deg, #3DCACA 0%, #268585 100%)",

        buttonGd003:
          "linear-gradient(0deg, #D9D9D9, #D9D9D9),linear-gradient(353.32deg, #21DFEB 2.63%, #35BDF0 39.09%, #5692FA 79.5%, #675CFF 100.88%),linear-gradient(357.04deg, #ED3BA4 -54.79%, #EE6F60 -50.68%, #6E55BE 26.61%, #4B34A6 66.91%, #E46B44 98.83%)",
        buttonGd004: "linear-gradient(180deg, #0F7171 0%, #095656 100%)",
        buttonGd005:
          " linear-gradient(180deg, #D46A6A 0%, #8F4848 20.83%, #592D2D 94.27%)",
        buttonGd006: " linear-gradient(180deg, #712D2D 0%, #562323 100%)",

        purpleGd:
          "linear-gradient(355.59deg, rgba(122, 135, 240, 0.51) 49.25%, rgba(255, 255, 255, 0.1173) 165.78%),linear-gradient(180deg, #F0FBFB 0%, #C1F0F0 100%)",
        timerGd: "linear-gradient(180deg, #B7B7B7 0%, #141414 100%)",
      },
      animation: {
        spinlight: "spinlight 5s linear infinite",
        dotstep: "dots 1.2s infinite ease-in-out",
      },
      keyframes: {
        spinlight: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
        dots: {
          "0%, 20%": { opacity: "0" },
          "40%": { opacity: "1" },
          "100%": { opacity: "0" },
        },
      },
      boxShadow: {
        textOutline: "0 0 2px 2px rgba(17, 72, 72, 1)",
      },
    },
  },
  plugins: [],
};
