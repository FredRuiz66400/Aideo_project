import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Design system Aidéo : sérieux, confiance, simplicité
        aideo: {
          primary: "#1e5f8a",   // Bleu principal
          primaryHover: "#164a6d",
          secondary: "#2d7a5e", // Vert (validation, sécurité)
          secondaryHover: "#23634b",
          muted: "#6b7280",     // Gris texte secondaire
          background: "#f8fafc",
          card: "#ffffff",
          border: "#e2e8f0",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        body: ["var(--font-source-sans)", "var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
