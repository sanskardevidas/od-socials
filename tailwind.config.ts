import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // strictly from OD Socials logo
        navy: "#0E224D",
        indigo: "#5B69E1",
        azure: "#4E9BE9",
        ice: "#C3CEE5",
        slatex: "#787D8F",
        alabaster: "#FAF6F0"
      },
      backgroundImage: {
        "brand-gradient": "linear-gradient(135deg, #4E9BE9 0%, #5B69E1 100%)",
        "grid-dots":
          "radial-gradient(circle at 1px 1px, rgba(195,206,229,0.25) 1px, transparent 1px)"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(78,155,233,0.35), 0 10px 40px -10px rgba(91,105,225,0.45)"
      },
      borderRadius: {
        xl2: "1.25rem",
        xl3: "1.75rem"
      },
      container: {
        center: true,
        padding: "1rem"
      }
    }
  },
  plugins: []
};
export default config;
