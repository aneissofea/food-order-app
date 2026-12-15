import React from 'react';
import { Box, Typography, Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { fonts } from '../theme/tokens';
import { useBrand, Script } from './brand';
import { credits } from '../data/photos';

const Footer = () => {
  const { c } = useBrand();
  return (
    <Box id="find-us" component="footer" sx={{ bgcolor: c.ink, color: c.cream, px: { xs: 2, md: 5 }, py: 6, scrollMarginTop: 80 }}>
      <Box sx={{ maxWidth: 1240, mx: 'auto', display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '2fr 1fr 1fr' } }}>
        <Box>
          <Script size={44} color={c.orange} outline={false}>Pssst Co.</Script>
          <Typography sx={{ mt: 1, opacity: 0.8, maxWidth: 320 }}>Pizza for the loud table. Open late, every day.</Typography>
        </Box>
        <Box>
          <Typography component="h2" sx={{ fontFamily: fonts.display, fontSize: 20, mb: 1 }}>HOURS</Typography>
          <Typography sx={{ opacity: 0.8 }}>Mon–Thu 11am–11pm<br />Fri–Sun 11am–2am</Typography>
        </Box>
        <Box>
          <Typography component="h2" sx={{ fontFamily: fonts.display, fontSize: 20, mb: 1 }}>FIND US</Typography>
          <Typography sx={{ opacity: 0.8 }}>Jalan Pizza 12<br />Kuala Lumpur</Typography>
        </Box>
      </Box>

      <Box sx={{ maxWidth: 1240, mx: 'auto', mt: 5, display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', fontSize: 12, opacity: 0.6 }}>
        {/*<Typography sx={{ fontSize: 12 }}>*/}
        {/*  Photos (free licence):{' '}*/}
        {/*  {credits.map((cr, i) => (*/}
        {/*    <React.Fragment key={cr.url}>*/}
        {/*      <Link href={cr.url} target="_blank" rel="noreferrer" color="inherit">{cr.who}</Link>/{cr.where}{i < credits.length - 1 ? ', ' : ''}*/}
        {/*    </React.Fragment>*/}
        {/*  ))}*/}
        {/*</Typography>*/}
        <Link component={RouterLink} to="/admin" color="inherit" sx={{ fontSize: 12 }}>Staff: kitchen dashboard →</Link>
      </Box>
    </Box>
  );
};

export default Footer;
