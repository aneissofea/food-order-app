import React from 'react';
import { Box, Typography } from '@mui/material';
import { fonts, radius } from '../../theme/tokens';
import { useBrand } from '../brand';

const KpiCard = ({ label, value, tone }) => {
  const { c } = useBrand();
  return (
    <Box sx={{ bgcolor: c.paper, border: `3px solid ${c.ink}`, borderRadius: `${radius.md}px`, p: 2, boxShadow: `4px 4px 0 ${tone || c.red}` }}>
      <Typography sx={{ fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: c.inkSoft }}>
        {label}
      </Typography>
      <Typography sx={{ fontFamily: fonts.display, fontSize: 40, lineHeight: 1.1 }}>{value}</Typography>
    </Box>
  );
};

export default KpiCard;
