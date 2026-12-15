// Small reusable brand pieces (sticker text, checker strip, ticker, price tag…).
// Each one is a tiny component. Read them like LEGO bricks.
import React, { createContext, useContext } from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import { keyframes } from '@emotion/react';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { colors, fonts, radius, checker } from '../theme/tokens';

// ── Brand context ────────────────────────────────────────────
// Gives every component the active palette as `c` (from tokens.js).
// Wrap part of the app in <BrandContext.Provider value={{ c: palettes.original }}>
// to re-colour just that part.
export const BrandContext = createContext({ c: colors });
export const useBrand = () => useContext(BrandContext);

// ── Logo ─────────────────────────────────────────────────────
// SVG in /public/brand (letters are vector shapes, no font needed).
// Set the height; the width follows the logo's proportions.
export const Logo = ({ height = 48, sx }) => (
  <Box
    component="img"
    src={`${process.env.PUBLIC_URL}/brand/pssst-za-logo.svg`}
    alt="Pssst Za"
    sx={{ height, width: 'auto', display: 'block', ...sx }}
  />
);

// ── Checker strip ────────────────────────────────────────────
export const CheckerStrip = ({ a, b, height = 24, size = 24, sx }) => {
  const { c } = useBrand();
  return <Box aria-hidden sx={{ height, ...checker(a || c.cream, b || c.red, size), ...sx }} />;
};

// ── Script word: the retro sticker-style accent ──────────────
export const Script = ({ children, color, size = 40, rotate = -6, outline = true, sx }) => {
  const { c } = useBrand();
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-block',
        fontFamily: fonts.script,
        fontSize: size,
        lineHeight: 1,
        color: color || c.red,
        transform: `rotate(${rotate}deg)`,
        textShadow: outline
          ? '3px 3px 0 #fff, -3px 3px 0 #fff, 3px -3px 0 #fff, -3px -3px 0 #fff, 0 3px 0 #fff, 3px 0 0 #fff, 0 -3px 0 #fff, -3px 0 0 #fff, 5px 6px 0 rgba(0,0,0,.18)'
          : 'none',
        ...sx,
      }}
    >
      {children}
    </Box>
  );
};

// ── Round sticker that slowly spins ──────────────────────────
const spin = keyframes`to { transform: rotate(360deg); }`;
export const SpinBadge = ({ text = 'HOT & FRESH', size = 120, sx }) => {
  const { c } = useBrand();
  return (
    <Box
      aria-hidden
      sx={{
        width: size, height: size, borderRadius: '50%', bgcolor: c.yellow,
        border: `4px solid ${c.ink}`, boxShadow: `4px 4px 0 ${c.ink}`,
        position: 'relative', display: 'grid', placeItems: 'center', ...sx,
      }}
    >
      <Box
        component="svg"
        viewBox="0 0 100 100"
        sx={{
          position: 'absolute', inset: 4,
          animation: `${spin} 14s linear infinite`,
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      >
        <defs>
          <path id="spin-circle" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
        </defs>
        <text fontFamily={fonts.display} fontSize="12" letterSpacing="2" fill={c.ink}>
          <textPath href="#spin-circle">{`${text} • ${text} • `}</textPath>
        </text>
      </Box>
      <Box sx={{ fontSize: size * 0.3 }}>🍕</Box>
    </Box>
  );
};

// ── Black ticker band ────────────────────────────────────────
const scroll = keyframes`from { transform: translateX(0); } to { transform: translateX(-50%); }`;
export const Marquee = ({ items, speed = 28 }) => {
  const { c } = useBrand();
  const row = [...items, ...items, ...items, ...items];
  return (
    <Box sx={{ bgcolor: c.ink, color: c.cream, overflow: 'hidden', py: 1.25 }}>
      <Box
        sx={{
          display: 'flex', width: 'max-content',
          animation: `${scroll} ${speed}s linear infinite`,
          '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
        }}
      >
        {[...row, ...row].map((t, i) => (
          <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 2, pr: 2, whiteSpace: 'nowrap' }}>
            {i % 2 === 0 && <Box component="span" sx={{ fontFamily: fonts.script, fontSize: 20, color: c.orange }}>Pssst</Box>}
            <Box component="span" sx={{ fontFamily: fonts.display, letterSpacing: '.08em', fontSize: 16 }}>{t}</Box>
            <Box component="span" sx={{ color: c.yellow }}>✦</Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

// ── Section heading: big condensed word + script accent ──────
export const SectionTitle = ({ big, script, color, scriptColor, align = 'center' }) => {
  const { c } = useBrand();
  return (
    <Box sx={{ textAlign: align, mb: 4 }}>
      <Typography component="h2" sx={{ fontFamily: fonts.display, fontSize: { xs: 56, md: 96 }, lineHeight: 0.9, color: color || c.red, textTransform: 'uppercase' }}>
        {big}
      </Typography>
      {script && <Script size={34} color={scriptColor || c.orange} sx={{ mt: -1.5 }}>{script}</Script>}
    </Box>
  );
};

// ── Price tag ────────────────────────────────────────────────
export const PriceTag = ({ price, sx }) => {
  const { c } = useBrand();
  return (
    <Box
      sx={{
        bgcolor: c.yellow, color: c.ink, fontFamily: fonts.display, fontSize: 22,
        px: 1.5, py: 0.25, borderRadius: `${radius.sm}px`, border: `3px solid ${c.ink}`,
        boxShadow: `3px 3px 0 ${c.ink}`, transform: 'rotate(-4deg)', ...sx,
      }}
    >
      RM{Number(price || 0).toFixed(2)}
    </Box>
  );
};

// ── Quantity stepper (− 1 +) ─────────────────────────────────
export const Stepper = ({ qty, onChange, small, label = 'item' }) => {
  const { c } = useBrand();
  const s = small ? 28 : 36;
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', border: `2px solid ${c.ink}`, borderRadius: `${radius.pill}px`, bgcolor: c.paper }}>
      <IconButton aria-label={`Remove one ${label}`} onClick={() => onChange(qty - 1)} sx={{ width: s, height: s }}>
        <RemoveIcon fontSize="small" />
      </IconButton>
      <Box sx={{ minWidth: 24, textAlign: 'center', fontWeight: 700 }} aria-live="polite">{qty}</Box>
      <IconButton aria-label={`Add one ${label}`} onClick={() => onChange(qty + 1)} sx={{ width: s, height: s }}>
        <AddIcon fontSize="small" />
      </IconButton>
    </Box>
  );
};
