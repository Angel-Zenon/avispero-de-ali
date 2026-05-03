/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Esto busca en subcarpetas como /components y /features
  ],
  theme: {
    extend: {
      colors: {
        // Paleta "El Avispero de Alí" (Tonos Avispa: Dorado, Negro y Tierra)
        "primary": "#6c5a00",
        "on-primary": "#fff2cd",
        "primary-container": "#ffd709",
        "on-primary-container": "#5b4b00",
        "primary-dim": "#5e4e00",
        "primary-fixed-dim": "#efc900",
        "on-primary-fixed": "#453900",
        "on-primary-fixed-variant": "#665500",

        "secondary": "#635d00",
        "on-secondary": "#fff691",
        "secondary-container": "#f2e752",
        "on-secondary-container": "#595300",
        "secondary-dim": "#565100",
        "secondary-fixed": "#f2e752",
        "secondary-fixed-dim": "#e3d845",
        "on-secondary-fixed": "#454100",
        "on-secondary-fixed-variant": "#635d00",

        "tertiary": "#536200",
        "on-tertiary": "#e5ff76",
        "tertiary-container": "#e3fd74",
        "on-tertiary-container": "#516000",
        "tertiary-dim": "#485500",
        "tertiary-fixed": "#e3fd74",
        "tertiary-fixed-dim": "#d5ee68",
        "on-tertiary-fixed": "#414d00",
        "on-tertiary-fixed-variant": "#5b6b00",

        "error": "#b02500",
        "on-error": "#ffefec",
        "error-container": "#f95630",
        "error-dim": "#b92902",

        "background": "#f6f6f6",
        "surface": "#f6f6f6",
        "on-surface": "#2d2f2f",
        "surface-variant": "#dbdddd",
        "on-surface-variant": "#5a5c5c",
        "surface-bright": "#f6f6f6",
        "surface-tint": "#6c5a00",

        "surface-container-lowest": "#ffffff",
        "surface-container-low": "#f0f1f1",
        "surface-container": "#e7e8e8",
        "surface-container-high": "#e1e3e3",
        "surface-container-highest": "#dbdddd",

        "outline": "#757777",
        "inverse-primary": "#ffd709",
        "inverse-on-surface": "#9c9d9d",
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "1.5rem",
      },
      fontFamily: {
        headline: ["Manrope", "sans-serif"],
        body: ["Inter", "sans-serif"],
        label: ["Inter", "sans-serif"],
      },
    },
  },
  // Para evitar errores de "require", usamos importaciones directas si es necesario, 
  // o dejamos que Tailwind los resuelva si están instalados.
  plugins: [], 
}