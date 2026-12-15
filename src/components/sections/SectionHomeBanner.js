import React from "react";
import { Box, Typography, Button, Stack } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import { fonts, radius } from "../../theme/tokens";
import { useBrand, Script, SpinBadge } from "../brand";
import ButtonPrimary from "../ui/buttons/ButtonPrimary";
import { photos } from "../../data/photos";

const SectionHomeBanner = ({ onOrderNow }) => {
    const { c } = useBrand();

    return (
        <Box id="top" component="section" sx={{ position: 'relative', overflow: 'hidden', px: { xs: 2, md: 5 }, pt: { xs: 4, md: 6 }, pb: { xs: 6, md: 8 } }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' }, gap: { xs: 4, md: 6 }, alignItems: 'center', maxWidth: 1240, mx: 'auto' }}>

                {/* Left: headline + CTAs */}
                <Box sx={{ position: 'relative' }}>
                    <Typography sx={{ fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', fontSize: 13, color: c.inkSoft }}>
                        Wood-fired · Kuala Lumpur · Since 2024
                    </Typography>
                    <Typography component="h1" sx={{ fontFamily: fonts.display, textTransform: 'uppercase', color: c.red, fontSize: { xs: 84, sm: 120, lg: 168 }, lineHeight: 0.86, mt: 1 }}>
                        Sunday<br />Pizza<br />Party
                    </Typography>
                    <Script size={52} rotate={-10} color={c.orange} sx={{ position: 'absolute', right: { xs: 8, md: 24 }, top: { xs: 92, md: 150 } }}>
                        pssst…
                    </Script>
                    <Typography sx={{ fontSize: 18, maxWidth: 440, mt: 2.5, color: c.inkSoft }}>
                        Blistered crusts, loud toppings, zero chill. Grab a box for the gang and we'll have it at your door in 30.
                    </Typography>
                    <Stack direction="row" spacing={1.5} sx={{ mt: 3 }}>
                        <ButtonPrimary size="large" onClick={onOrderNow}>Order now</ButtonPrimary>
                        <Button size="large" variant="outlined" color="inherit" href="#party" sx={{ borderWidth: 2 }}>
                            See the Party Box
                        </Button>
                    </Stack>
                    <Stack direction="row" spacing={2.5} sx={{ mt: 3, fontSize: 14, fontWeight: 700, flexWrap: 'wrap', rowGap: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            <StarIcon sx={{ color: c.yellow }} fontSize="small" /> 4.9 (2k reviews)
                        </Box>
                        <Box>🛵 30-min delivery</Box>
                        <Box>✅ Halal certified</Box>
                    </Stack>
                </Box>

                {/* Right: photo collage */}
                <Box sx={{ position: 'relative', minHeight: { xs: 380, md: 560 } }}>
                    <Box sx={{ position: 'absolute', inset: { xs: '0 10% 10% 0', md: '0 12% 8% 0' }, borderRadius: `${radius.lg}px`, border: `4px solid ${c.ink}`, boxShadow: `10px 10px 0 ${c.red}`, overflow: 'hidden' }}>
                        <Box component="img" src={photos.hero} alt="Friends sharing cheesy pepperoni pizza at a party" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                    </Box>
                    <Box sx={{ position: 'absolute', right: 0, bottom: 0, width: { xs: 150, md: 220 }, bgcolor: '#fff', p: 1, pb: 4, transform: 'rotate(6deg)', boxShadow: '0 12px 30px rgba(0,0,0,.25)' }}>
                        <Box component="img" src={photos.polaroid} alt="Friends laughing and sharing pizza at night" sx={{ width: '100%', aspectRatio: '1', objectFit: 'cover', display: 'block' }} />
                        <Script size={18} rotate={0} outline={false} color={c.ink} sx={{ position: 'absolute', bottom: 6, left: 12 }}>sun. 2am ♥</Script>
                    </Box>
                    <SpinBadge size={110} sx={{ position: 'absolute', left: { xs: -6, md: -30 }, bottom: { xs: 20, md: 40 } }} />
                </Box>
            </Box>
        </Box>
    );
};

export default SectionHomeBanner;
