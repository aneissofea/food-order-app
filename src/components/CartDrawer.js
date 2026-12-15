// The cart, as a drawer that slides in from the right (full screen on phones).
// It doesn't keep any state of its own: everything comes from Users.js via props.
import React from 'react';
import { Box, Typography, IconButton, Drawer, Divider } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/DeleteOutline';
import { fonts } from '../theme/tokens';
import { useBrand, Stepper } from './brand';
import ButtonPrimary from './ui/buttons/ButtonPrimary';
import { photos } from '../data/photos';

export const DELIVERY_FEE = 5;

const money = (n) => `RM${n.toFixed(2)}`;

const CartDrawer = ({ open, onClose, lines, onQtyChange, onBrowse, onCheckout }) => {
  const { c } = useBrand();
  const subtotal = lines.reduce((sum, l) => sum + l.qty * l.price, 0);
  const total = subtotal + DELIVERY_FEE;

  return (
    <Drawer anchor="right" open={open} onClose={onClose} PaperProps={{ sx: { width: { xs: '100%', sm: 420 }, bgcolor: c.cream, color: c.ink } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', p: 2.5, borderBottom: `3px solid ${c.ink}` }}>
        <Typography component="h2" sx={{ fontFamily: fonts.display, fontSize: 32, textTransform: 'uppercase' }}>Your order</Typography>
        <IconButton aria-label="Close cart" onClick={onClose} sx={{ ml: 'auto' }}><CloseIcon /></IconButton>
      </Box>

      {lines.length === 0 ? (
        // Empty state: always give people a way forward
        <Box sx={{ p: 4, textAlign: 'center', my: 'auto' }}>
          <Box component="img" src={photos.orange} alt="" sx={{ width: 180, height: 180, objectFit: 'cover', borderRadius: '50%', border: `4px solid ${c.ink}` }} />
          <Typography sx={{ fontFamily: fonts.display, fontSize: 28, mt: 2 }}>NOTHING HERE YET</Typography>
          <Typography sx={{ color: c.inkSoft, mb: 2 }}>Your pizza party starts with one slice.</Typography>
          <ButtonPrimary onClick={onBrowse}>Browse the menu</ButtonPrimary>
        </Box>
      ) : (
        <>
          <Box sx={{ flexGrow: 1, overflowY: 'auto', p: 2.5, display: 'flex', flexDirection: 'column', gap: 2 }}>
            {lines.map((l) => (
              <Box key={l.id} sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
                <Box component="img" src={l.image} alt="" sx={{ width: 64, height: 64, borderRadius: '8px', objectFit: 'cover', border: `2px solid ${c.ink}` }} />
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 700 }} noWrap>{l.title}</Typography>
                  <Typography sx={{ color: c.inkSoft, fontSize: 14 }}>{money(l.qty * l.price)}</Typography>
                </Box>
                <Stepper small qty={l.qty} label={l.title} onChange={(n) => onQtyChange(l.id, n)} />
                <IconButton aria-label={`Remove ${l.title}`} onClick={() => onQtyChange(l.id, 0)}><DeleteIcon /></IconButton>
              </Box>
            ))}
          </Box>

          <Box sx={{ p: 2.5, borderTop: `3px solid ${c.ink}`, bgcolor: c.paper }}>
            <Row label="Subtotal" value={money(subtotal)} />
            <Row label="Delivery" value={money(DELIVERY_FEE)} />
            <Divider sx={{ my: 1 }} />
            <Row label="Total" value={money(total)} bold />
            <ButtonPrimary fullWidth size="large" sx={{ mt: 2 }} onClick={onCheckout}>
              Checkout · {money(total)}
            </ButtonPrimary>
          </Box>
        </>
      )}
    </Drawer>
  );
};

const Row = ({ label, value, bold }) => (
  <Box sx={{ display: 'flex', justifyContent: 'space-between', py: 0.5, fontWeight: bold ? 700 : 400, fontSize: bold ? 20 : 16 }}>
    <span>{label}</span>
    <span>{value}</span>
  </Box>
);

export default CartDrawer;
