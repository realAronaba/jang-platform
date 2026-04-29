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
        // Palette principale Sonatel
        navy: "#0E2A3B",
        teal: {
          DEFAULT: "#0F6E56",
          light: "#1D9E75",
        },
        orange: "#E66C37",
        cream: "#F4EFE6",
        secondary: "#5F5E5A",

        // Tags par axe thématique
        tag: {
          data: {
            bg: "#EEEDFE",
            text: "#3C3489",
          },
          digital: {
            bg: "#E6F1FB",
            text: "#0C447C",
          },
          tech: {
            bg: "#FAECE7",
            text: "#712B13",
          },
        },

        // Statuts formateurs
        status: {
          disponible: {
            bg: "#EAF3DE",
            text: "#27500A",
          },
          bientot: {
            bg: "#E1F5EE",
            text: "#085041",
          },
          occupe: {
            bg: "#FAEEDA",
            text: "#633806",
          },
        },
      },
    },
  },
  plugins: [],
};
export default config;
