import React from "react";
import { Badge, Box, IconButton, Link } from "@mui/material";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBagOutlined";
import ButtonPrimary from "./ui/buttons/ButtonPrimary";
import { Script, useBrand } from "./brand";

// The header doesn't own the cart. Users.js does ("lifting state up").
// It only needs the number to show and what to do when clicked.
const NAV_LINKS = [
    { label: 'Menu', href: '#menu' },
    { label: 'Party Box', href: '#party' },
    { label: 'Find us', href: '#find-us' },
];

const Header = ({ cartCount, onOpenCart, onOrderNow }) => {
    const { c } = useBrand();

    return (
        <Box
            component="header"
            sx={{
                position: 'sticky', top: 0, zIndex: 10,
                bgcolor: c.cream, borderBottom: `3px solid ${c.ink}`,
                display: 'flex', alignItems: 'center', gap: 2,
                px: { xs: 2, md: 5 }, py: 1.25,
            }}
        >
            <Link href="#top" underline="none" aria-label="Pssst Co. home">
                <Script size={34} rotate={-4}>Pssst Co.</Script>
            </Link>

            <Box component="nav" sx={{ display: { xs: 'none', md: 'flex' }, gap: 3, mx: 'auto', fontWeight: 700, textTransform: 'uppercase', fontSize: 14, letterSpacing: '.06em' }}>
                {NAV_LINKS.map((l) => (
                    <Link key={l.href} href={l.href} underline="hover" color="inherit">{l.label}</Link>
                ))}
            </Box>

            <Box sx={{ ml: { xs: 'auto', md: 0 }, display: 'flex', gap: 1, alignItems: 'center' }}>
                <ButtonPrimary onClick={onOrderNow} sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
                    Order now
                </ButtonPrimary>
                <IconButton
                    onClick={onOpenCart}
                    aria-label={`Open cart, ${cartCount} items`}
                    sx={{
                        color: c.ink,
                        border: `2px solid ${c.ink}`,
                        '&:hover': { bgcolor: c.ink, color: c.cream },
                    }}
                >
                    <Badge badgeContent={cartCount} color="primary">
                        <ShoppingBagIcon />
                    </Badge>
                </IconButton>
            </Box>
        </Box>
    );
};

export default Header;
