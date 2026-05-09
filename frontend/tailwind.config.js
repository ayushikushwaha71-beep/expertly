/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "surface-container": "#1d2026",
        "on-tertiary-fixed-variant": "#004e5c",
        "outline-variant": "#484550",
        "on-tertiary": "#003640",
        "on-tertiary-container": "#009fba",
        "on-tertiary-fixed": "#001f26",
        "on-primary-fixed-variant": "#4a3a87",
        "on-background": "#e1e2eb",
        "surface-container-low": "#191c22",
        "surface-tint": "#cbbeff",
        "background": "#10131a",
        "secondary-fixed-dim": "#ddb7ff",
        "on-surface": "#e1e2eb",
        "surface-container-lowest": "#0b0e14",
        "error": "#ffb4ab",
        "inverse-primary": "#6252a1",
        "primary": "#cbbeff",
        "surface-container-highest": "#32353c",
        "surface-bright": "#363940",
        "error-container": "#93000a",
        "primary-fixed": "#e7deff",
        "tertiary": "#4cd7f6",
        "on-primary": "#33226f",
        "on-secondary-container": "#d6a9ff",
        "tertiary-container": "#002f38",
        "primary-container": "#2d1b69",
        "on-error-container": "#ffdad6",
        "surface-dim": "#10131a",
        "on-secondary-fixed": "#2c0051",
        "on-secondary-fixed-variant": "#6900b3",
        "surface": "#10131a",
        "on-surface-variant": "#cac4d2",
        "inverse-on-surface": "#2e3037",
        "on-primary-fixed": "#1e055a",
        "on-error": "#690005",
        "secondary-fixed": "#f0dbff",
        "tertiary-fixed": "#acedff",
        "surface-container-high": "#272a31",
        "primary-fixed-dim": "#cbbeff",
        "outline": "#938f9c",
        "secondary-container": "#6f00be",
        "on-secondary": "#490080",
        "inverse-surface": "#e1e2eb",
        "tertiary-fixed-dim": "#4cd7f6",
        "surface-variant": "#32353c",
        "on-primary-container": "#9686d9",
        "secondary": "#ddb7ff"
      },
      borderRadius: {
        "DEFAULT": "1rem",
        "lg": "2rem",
        "xl": "3rem",
        "full": "9999px"
      },
      spacing: {
        "container-padding": "32px",
        "margin-desktop": "40px",
        "base": "8px",
        "gutter": "24px",
        "radius-full": "9999px",
        "margin-mobile": "16px"
      },
      fontFamily: {
        "body-lg": ["Inter"],
        "body-md": ["Inter"],
        "display-lg": ["Sora"],
        "headline-md": ["Sora"],
        "headline-lg": ["Sora"],
        "label-md": ["Inter"]
      },
      fontSize: {
        "body-lg": ["18px", {"lineHeight": "1.6", "fontWeight": "400"}],
        "body-md": ["16px", {"lineHeight": "1.5", "fontWeight": "400"}],
        "display-lg": ["48px", {"lineHeight": "1.1", "letterSpacing": "-0.02em", "fontWeight": "700"}],
        "headline-md": ["24px", {"lineHeight": "1.3", "fontWeight": "600"}],
        "headline-lg": ["32px", {"lineHeight": "1.2", "fontWeight": "600"}],
        "label-md": ["14px", {"lineHeight": "1.2", "letterSpacing": "0.05em", "fontWeight": "600"}]
      }
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/container-queries')
  ],
}
