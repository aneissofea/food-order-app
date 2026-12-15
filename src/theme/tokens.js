// ─────────────────────────────────────────────────────────────
//  DESIGN TOKENS — the one place to change colours & fonts.
//
//  Import what you need anywhere:
//    import { colors, fonts } from '../theme/tokens';
//    <Box sx={{ bgcolor: colors.red, fontFamily: fonts.display }} />
//
//  Want to try the other palette? Change ACTIVE_PALETTE below.
// ─────────────────────────────────────────────────────────────

export const palettes = {
  // Your current colours (pulled from Users.js / Admin.js / Footer.js)
  original: {
    name: 'Original (dusty blue)',
    red: '#CE383C',
    redDark: '#AB3033',
    orange: '#E07A3F',
    yellow: '#D9C447',
    cream: '#F7F2E7',
    paper: '#FFFFFF',
    ink: '#2E3B4E',
    inkSoft: '#5B6878',
    accent: '#7DA0B3',
  },

  // New direction: "Sunday Flash", a hot red/orange/cream pizza-party palette
  sunday: {
    name: 'Sunday Flash (red + orange)',
    red: '#E8321E', // tomato. Main brand colour, CTAs
    redDark: '#B8230F', // hover / pressed
    orange: '#FF8A1F', // secondary, checker pattern, highlights
    yellow: '#FFC93C', // price tags, badges, stars
    cream: '#FFF1DC', // page background (warmer than white)
    paper: '#FFFAF2', // cards, sheets
    ink: '#1F1A17', // text, ticker band (warm black, not #000)
    inkSoft: '#6B5E55', // secondary text
    accent: '#7DA0B3', // your old blue, kept for "info" states and continuity
  },
};

export const ACTIVE_PALETTE = 'sunday';
export const colors = palettes[ACTIVE_PALETTE];

// Fonts are self-hosted: see src/theme/fonts.js (all free / OFL licensed)
export const fonts = {
  display: "'Anton', Impact, 'Arial Narrow', sans-serif", // giant condensed headlines
  script: "'Leckerli One', 'Pacifico', cursive", // logo + little accent words
  body: "'DM Sans', 'Inter', Arial, sans-serif", // everything else
};

export const radius = { sm: 8, md: 16, lg: 28, pill: 999 };

// Reusable checkerboard background. Pass any two colours.
export const checker = (a, b, size = 24) => ({
  backgroundColor: a,
  backgroundImage: `conic-gradient(${b} 25%, transparent 0 50%, ${b} 0 75%, transparent 0)`,
  backgroundSize: `${size}px ${size}px`,
});
