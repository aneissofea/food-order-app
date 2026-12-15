// MUI theme built from tokens.js.
// Wrap any page in <ThemeProvider theme={makeTheme(colors)}> and MUI components
// (Button, Chip, Switch, TextField...) pick up the brand colours automatically,
// so you don't have to repeat `sx={{ backgroundColor: '#CE383C' }}` on every button.
import { createTheme } from '@mui/material/styles';
import { colors as activeColors, fonts, radius } from './tokens';

export const makeTheme = (c = activeColors) =>
  createTheme({
    palette: {
      primary: { main: c.red, dark: c.redDark, contrastText: '#fff' },
      secondary: { main: c.orange, contrastText: c.ink },
      warning: { main: c.yellow },
      info: { main: c.accent },
      background: { default: c.cream, paper: c.paper },
      text: { primary: c.ink, secondary: c.inkSoft },
    },
    shape: { borderRadius: radius.md },
    typography: {
      fontFamily: fonts.body,
      h1: { fontFamily: fonts.display, textTransform: 'uppercase', lineHeight: 0.9 },
      h2: { fontFamily: fonts.display, textTransform: 'uppercase', lineHeight: 0.95 },
      h3: { fontFamily: fonts.display, textTransform: 'uppercase' },
      h4: { fontFamily: fonts.display, textTransform: 'uppercase' },
      button: { fontWeight: 700, letterSpacing: '0.04em' },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: { borderRadius: radius.pill, paddingInline: 22 },
        },
      },
      MuiChip: { styleOverrides: { root: { fontWeight: 700 } } },
    },
  });

const theme = makeTheme();
export default theme;
