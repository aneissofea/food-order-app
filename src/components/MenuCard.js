// One menu card. Used on the customer page and as the live preview in admin.
import React from 'react';
import { Box, Typography, Button, Chip } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { fonts, radius } from '../theme/tokens';
import { useBrand, PriceTag, Stepper } from './brand';
import ButtonPrimary from './ui/buttons/ButtonPrimary';

const MenuCard = ({ item, qty = 0, onAdd, onQtyChange, preview = false }) => {
  const { c } = useBrand();
  const soldOut = item.available === false;

  return (
    <Box
      component="article"
      sx={{
        bgcolor: c.paper,
        borderRadius: `${radius.lg}px`,
        border: `3px solid ${c.ink}`,
        boxShadow: `6px 6px 0 ${c.ink}`,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform .15s ease, box-shadow .15s ease',
        '&:hover': preview || soldOut ? {} : { transform: 'translate(-3px,-3px)', boxShadow: `9px 9px 0 ${c.ink}` },
      }}
    >
      {/* Photo + price tag */}
      <Box sx={{ position: 'relative', aspectRatio: '4 / 3', bgcolor: c.cream, borderBottom: `3px solid ${c.ink}` }}>
        {item.image ? (
          <Box
            component="img"
            src={item.image}
            alt={item.title}
            loading="lazy"
            sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', filter: soldOut ? 'grayscale(1)' : 'none', opacity: soldOut ? 0.7 : 1 }}
          />
        ) : (
          <Box sx={{ height: '100%', display: 'grid', placeItems: 'center', color: c.inkSoft, fontSize: 14 }}>Image preview</Box>
        )}
        <PriceTag price={item.price} sx={{ position: 'absolute', right: 12, bottom: -18 }} />
        {soldOut ? (
          <Chip label="SOLD OUT" size="small" sx={{ position: 'absolute', left: 12, top: 12, bgcolor: c.ink, color: '#fff' }} />
        ) : item.tag ? (
          <Chip label={item.tag} size="small" sx={{ position: 'absolute', left: 12, top: 12, bgcolor: c.red, color: '#fff' }} />
        ) : null}
      </Box>

      {/* Text + action */}
      <Box sx={{ p: 2.5, pt: 3, display: 'flex', flexDirection: 'column', gap: 1, flexGrow: 1 }}>
        <Typography component="h3" sx={{ fontFamily: fonts.display, fontSize: 28, lineHeight: 1, textTransform: 'uppercase', color: c.ink }}>
          {item.title || 'Pizza name'}
        </Typography>
        <Typography sx={{ color: c.inkSoft, fontSize: 15, flexGrow: 1 }}>
          {item.description || 'Short, tasty description.'}
        </Typography>
        <Box sx={{ mt: 1 }}>
          {soldOut ? (
            <Button disabled fullWidth variant="outlined">Back next Sunday</Button>
          ) : qty > 0 ? (
            <Stepper qty={qty} label={item.title} onChange={(n) => onQtyChange?.(item.id, n)} />
          ) : (
            <ButtonPrimary fullWidth startIcon={<AddIcon />} onClick={() => onAdd?.(item)}>
              Add to order
            </ButtonPrimary>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default MenuCard;
