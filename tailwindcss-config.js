// tailwind.config.js
const plugin = require('tailwindcss/plugin');

const {
  default: flattenColorPalette,
} = require('tailwindcss/lib/util/flattenColorPalette');

module.exports = {
  // ...
  plugins: [
    plugin(function({ addUtilities, theme }) {
      const strokeWidths = theme('strokeWidth', {}); // Retrieve stroke widths from the theme
      const colors = theme('colors', {}); // Retrieve colors from the theme

      // Generate stroke width utilities
      const strokeWidthUtilities = Object.entries(strokeWidths).map(([key, value]) => {
        return {
          [`.text-stroke-${key}`]: {
            '-webkit-text-stroke-width': value,
          },
        };
      });

      // Generate stroke color utilities
      const strokeColorUtilities = Object.entries(colors).flatMap(([colorName, colorShades]) => {
        if (typeof colorShades === 'string') {
          return {
            [`.text-stroke-${colorName}`]: {
              '-webkit-text-stroke-color': colorShades,
            },
          };
        }
        return Object.entries(colorShades).map(([shade, colorValue]) => {
          return {
            [`.text-stroke-${colorName}-${shade}`]: {
              '-webkit-text-stroke-color': colorValue,
            },
          };
        });
      });

      addUtilities(strokeWidthUtilities, ['responsive']);
      addUtilities(strokeColorUtilities, ['responsive']);
    }),
  ],
  theme: {
    extend: {
      strokeWidth: {
        '1': '1px',
        '2': '2px',
        '3': '3px',
        // Add more stroke widths as needed
      },
      colors: {
        crewWest: "#FFB6C1",
        crewSummer: "#FFD700",
        crewCindy: "#87CEFA",
        crewEzra: "#98FB98",
        crewWinter: "#B0C4DE",
        crewCostel: "#D8BFD8",
      },
    },
    boxShadow: {
      input: `0px 2px 3px -1px rgba(0,0,0,0.1), 0px 1px 0px 0px rgba(25,28,33,0.02), 0px 0px 0px 1px rgba(25,28,33,0.08)`,
    },
  },
  // ...
};
