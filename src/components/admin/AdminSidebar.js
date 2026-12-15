import React from 'react';
import { Box, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import MenuBookIcon from '@mui/icons-material/RestaurantMenu';
import StorefrontIcon from '@mui/icons-material/StorefrontOutlined';
import { radius } from '../../theme/tokens';
import { useBrand, Script } from '../brand';

const AdminSidebar = () => {
  const { c } = useBrand();

  const linkSx = (active) => ({
    display: 'flex', alignItems: 'center', gap: 1.5, px: 1.5, py: 1.1,
    borderRadius: `${radius.sm}px`, fontWeight: 700, whiteSpace: 'nowrap',
    color: 'inherit', textDecoration: 'none',
    bgcolor: active ? c.red : 'transparent',
    '&:hover': { bgcolor: active ? c.red : 'rgba(255,255,255,.08)' },
    '&:focus-visible': { outline: `2px solid ${c.yellow}` },
  });

  return (
    <Box
      component="aside"
      sx={{
        bgcolor: c.ink, color: c.cream, p: 2.5,
        display: 'flex', flexDirection: { xs: 'row', md: 'column' }, gap: 1,
        alignItems: { xs: 'center', md: 'stretch' }, overflowX: 'auto',
        position: { md: 'sticky' }, top: 0, height: { md: '100vh' },
      }}
    >
      <Box sx={{ mb: { md: 3 }, mr: { xs: 2, md: 0 } }}>
        <Script size={30} color={c.orange} outline={false} rotate={-4}>Pssst Co.</Script>
        <Typography sx={{ fontSize: 11, letterSpacing: '.14em', opacity: 0.6, display: { xs: 'none', md: 'block' } }}>
          KITCHEN DASHBOARD
        </Typography>
      </Box>
      <Box component="span" sx={linkSx(true)} aria-current="page">
        <MenuBookIcon fontSize="small" /> Menu
      </Box>
      <Box component={RouterLink} to="/" sx={linkSx(false)}>
        <StorefrontIcon fontSize="small" /> View site
      </Box>
    </Box>
  );
};

export default AdminSidebar;
