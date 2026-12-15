import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { fonts, radius } from "../../theme/tokens";
import { useBrand, CheckerStrip, Script } from "../brand";
import ButtonPrimary from "../ui/buttons/ButtonPrimary";
import { photos } from "../../data/photos";

const SectionPartyBox = ({ onCta }) => {
    const { c } = useBrand();

    return (
        <Box id="party" component="section" sx={{ scrollMarginTop: 80 }}>
            <CheckerStrip a={c.cream} b={c.red} />
            <Box sx={{ bgcolor: c.red, color: '#fff', px: { xs: 2, md: 5 }, py: { xs: 6, md: 8 } }}>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 5, alignItems: 'center', maxWidth: 1240, mx: 'auto' }}>
                    <Box sx={{ borderRadius: `${radius.lg}px`, overflow: 'hidden', border: `4px solid ${c.ink}`, transform: 'rotate(-2deg)', boxShadow: `10px 10px 0 ${c.ink}` }}>
                        <Box component="img" src={photos.spread} alt="Overhead pizza party spread on a checkered tablecloth" sx={{ width: '100%', height: { xs: 280, md: 420 }, objectFit: 'cover', display: 'block' }} />
                    </Box>
                    <Box>
                        <Script size={40} color={c.yellow} outline={false}>the</Script>
                        <Typography component="h2" sx={{ fontFamily: fonts.display, fontSize: { xs: 64, md: 96 }, lineHeight: 0.9, textTransform: 'uppercase', color: c.cream }}>
                            Party Box
                        </Typography>
                        <Typography sx={{ fontSize: 18, mt: 2, maxWidth: 420, opacity: 0.95 }}>
                            2 large pizzas, 12 hot wings, garlic knots and 4 sodas. Feeds the whole group chat.
                        </Typography>
                        <Stack direction="row" spacing={2} alignItems="center" sx={{ mt: 3 }}>
                            <Box sx={{ fontFamily: fonts.display, fontSize: 48, color: c.yellow }}>RM99</Box>
                            <Box sx={{ textDecoration: 'line-through', opacity: 0.7, fontSize: 20 }}>RM128</Box>
                        </Stack>
                        <ButtonPrimary size="large" onClick={onCta} sx={{ mt: 2, bgcolor: c.ink, '&:hover': { bgcolor: '#000' } }}>
                            Build your Party Box
                        </ButtonPrimary>
                    </Box>
                </Box>
            </Box>
            <CheckerStrip a={c.red} b={c.cream} />
        </Box>
    );
};

export default SectionPartyBox;
