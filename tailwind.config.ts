import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        embox: {
          navy: "#092D52",
          blue: "#0875BD",
          green: "#69B843",
          ink: "#102A43",
          mist: "#F3F7FA"
        }
      },
      boxShadow: {
        soft: "0 18px 60px rgba(9, 45, 82, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
