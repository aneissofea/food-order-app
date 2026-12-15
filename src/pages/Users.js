import React, { useState } from 'react';
import { Box, Snackbar, Button } from '@mui/material';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CartDrawer from '../components/CartDrawer';
import SectionHomeBanner from '../components/sections/SectionHomeBanner';
import SectionMenu from '../components/sections/SectionMenu';
import SectionPartyBox from '../components/sections/SectionPartyBox';
import { Marquee, useBrand } from '../components/brand';
import { fonts } from '../theme/tokens';

// The customer page. It OWNS the cart state, because three children need it:
// Header (count), SectionMenu (add / steppers) and CartDrawer (list + total).
const Users = ({ menuItems }) => {
  const { c } = useBrand();

  // { [itemId]: quantity }: e.g. { 1: 2, 4: 1 }
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // ── derived values (calculated, not stored) ──
  // Look items up from menuItems so price changes / sold-out in admin apply immediately.
  const cartLines = menuItems
    .filter((item) => cart[item.id] && item.available !== false)
    .map((item) => ({ ...item, qty: cart[item.id] }));
  const cartCount = cartLines.reduce((n, l) => n + l.qty, 0);

  // ── actions ──
  // setCart(prev => …) is a "functional update": always works on the latest state.
  const setQty = (id, qty) =>
    setCart((prev) => {
      const next = { ...prev };
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });

  const addToCart = (item) => {
    setCart((prev) => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }));
    setToast(`${item.title} added to your order`);
  };

  const scrollToMenu = () => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });

  const checkout = () => {
    setCart({});
    setCartOpen(false);
    setToast("Order placed! We're firing up the oven 🔥");
  };

  return (
    <Box sx={{ bgcolor: c.cream, color: c.ink, fontFamily: fonts.body, minHeight: '100vh' }}>
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} onOrderNow={scrollToMenu} />

      <main>
        <SectionHomeBanner onOrderNow={scrollToMenu} />
        <Marquee items={['Hot & fresh', 'Order now', 'Sunday pizza party', 'Free garlic knots over RM80']} />
        <SectionMenu menuItems={menuItems} cart={cart} onAdd={addToCart} onQtyChange={setQty} />
        <SectionPartyBox onCta={scrollToMenu} />
      </main>

      <Footer />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        lines={cartLines}
        onQtyChange={setQty}
        onBrowse={() => { setCartOpen(false); scrollToMenu(); }}
        onCheckout={checkout}
      />

      <Snackbar
        open={!!toast}
        autoHideDuration={2500}
        onClose={() => setToast(null)}
        message={toast}
        action={cartCount > 0 && (
          <Button color="secondary" size="small" onClick={() => { setToast(null); setCartOpen(true); }}>View cart</Button>
        )}
      />
    </Box>
  );
};

export default Users;
