import {AppBar, Badge, Box, Button, IconButton, Toolbar, Typography} from "@mui/material";
import AddToCartModal from "../modal/AddToCartModal";
import React, {useState} from "react";
import ButtonPrimary from "./ui/buttons/ButtonPrimary";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBagOutlined";

const Header = ({cartItems, open, handleOpenCart, handleCloseCart, handleRemoveFromCart, handleUpdateQuantity}) => {
    return (
        <AppBar position="fixed" elevation={0} sx={{ backgroundColor: 'var(--cream)', color: 'var(--ink)', padding: '0', borderBottom: '1.5px solid var(--ink)'}}>
            <Toolbar>
                <Typography variant="h6" sx={{ fontFamily: 'Inter, Arial, sans-serif', fontSize:'28px', fontWeight:'bold' }}>PSSTCO.</Typography>

                {/* Middle Section: Links (add component={Link} to Button if got links ya) */}
                <Box sx={{ flexGrow: 1, display: 'flex', justifyContent: 'center', fontFamily: 'Inter, Arial, sans-serif', fontSize:'18px,'}}>
                    <Button to="#menu" color="inherit">Menu</Button>
                    <Button to="#" color="inherit">Sunday Party</Button>
                    <Button to="#" color="inherit">About</Button>
                    <Button to="#" color="inherit">Find Us</Button>
                </Box>

                {/* Right Section: Cart Button */}
                <ButtonPrimary onClick={handleOpenCart}>Order Now</ButtonPrimary>

                <IconButton
                    onClick={handleOpenCart}
                    aria-label="Open cart"
                    sx={{
                        ml: 1,
                        color: 'var(--ink)',
                        border: '2px solid var(--ink)',
                        borderRadius: '999px',
                        '&:hover': { backgroundColor: 'var(--ink)', color: 'var(--cream)' },
                    }}
                >
                    <Badge badgeContent={cartItems.reduce((total, item) => total + item.quantity, 0)}
                        sx={{ '& .MuiBadge-badge': { backgroundColor: 'var(--red)', color: '#fff' } }}>
                        <ShoppingBagIcon sx={{ fontSize: 24 }} />
                    </Badge>
                </IconButton>

                <AddToCartModal
                    open={open}              // Controls visibility of modal
                    onClose={handleCloseCart} // Close modal function
                    cartItems={cartItems}     // Pass cart items to modal
                    onRemove={handleRemoveFromCart} // Pass remove function
                    onUpdateQuantity={handleUpdateQuantity} // Pass quantity update function
                />

            </Toolbar>
        </AppBar>
    )
}

export default Header;