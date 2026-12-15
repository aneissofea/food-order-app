// Self-hosted brand fonts (Fontsource packages, SIL Open Font License).
// Webpack bundles the .woff2 files with the app, so there are no requests to Google.
// Imported once, in src/index.js. Names used in CSS live in tokens.js → fonts.
//
// Only the weights we actually use are imported, so visitors don't download the rest.

// Display: big condensed headlines. Anton only comes in one weight (400).
import '@fontsource/anton/400.css';

// Body
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';

// Script accent (logo, "pssst…")
import '@fontsource/leckerli-one/400.css';
