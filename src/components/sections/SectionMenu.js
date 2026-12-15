import React, { useState } from "react";
import { Box, Chip, Stack, Typography } from "@mui/material";
import { useBrand, SectionTitle } from "../brand";
import MenuCard from "../MenuCard";
import { CATEGORIES } from "../../data/menu";

const FILTERS = ['All', ...CATEGORIES];

// `cart` is an object like { 3: 2, 5: 1 } (item id → quantity).
const SectionMenu = ({ menuItems, cart, onAdd, onQtyChange }) => {
    const { c } = useBrand();
    const [category, setCategory] = useState('All');

    // Derived value: calculated from state on every render, never stored separately
    const visible = menuItems.filter((item) => category === 'All' || item.category === category);

    return (
        <Box id="menu" component="section" sx={{ px: { xs: 2, md: 5 }, py: { xs: 6, md: 10 }, maxWidth: 1240, mx: 'auto', scrollMarginTop: 80 }}>
            <SectionTitle big="The Menu" script="fresh out the oven" />

            <Stack direction="row" spacing={1} justifyContent="center" sx={{ mb: 5, flexWrap: 'wrap', rowGap: 1 }} role="tablist" aria-label="Filter menu">
                {FILTERS.map((cat) => {
                    const active = category === cat;
                    return (
                        <Chip
                            key={cat}
                            role="tab"
                            aria-selected={active}
                            label={cat}
                            onClick={() => setCategory(cat)}
                            sx={{
                                px: 1, height: 38, fontSize: 15, border: `2px solid ${c.ink}`,
                                bgcolor: active ? c.ink : 'transparent', color: active ? c.cream : c.ink,
                                '&:hover': { bgcolor: active ? c.ink : c.paper },
                            }}
                        />
                    );
                })}
            </Stack>

            {visible.length === 0 ? (
                <Typography sx={{ textAlign: 'center', color: c.inkSoft }}>Nothing in this category yet. Check back Sunday.</Typography>
            ) : (
                <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' } }}>
                    {visible.map((item) => (
                        <MenuCard key={item.id} item={item} qty={cart[item.id] || 0} onAdd={onAdd} onQtyChange={onQtyChange} />
                    ))}
                </Box>
            )}
        </Box>
    );
};

export default SectionMenu;
