import React, { useState } from 'react';
import {
  Box, Typography, Button, TextField, InputAdornment, Dialog, DialogTitle, DialogContent, DialogActions, Snackbar,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import SearchIcon from '@mui/icons-material/Search';
import { fonts, radius } from '../theme/tokens';
import { useBrand } from '../components/brand';
import ButtonPrimary from '../components/ui/buttons/ButtonPrimary';
import AdminSidebar from '../components/admin/AdminSidebar';
import KpiCard from '../components/admin/KpiCard';
import MenuTable from '../components/admin/MenuTable';
import MenuItemEditor from '../components/admin/MenuItemEditor';

// The kitchen dashboard. menuItems live in App.js (shared with the customer page),
// so every change here goes through setMenuItems.
const Admin = ({ menuItems, setMenuItems }) => {
  const { c } = useBrand();
  const [query, setQuery] = useState('');
  const [editor, setEditor] = useState({ open: false, item: null }); // item: null = new
  const [toDelete, setToDelete] = useState(null);
  const [undo, setUndo] = useState(null); // { item, index }

  // ── derived values ──
  const filtered = menuItems.filter((i) => i.title.toLowerCase().includes(query.trim().toLowerCase()));
  const availableCount = menuItems.filter((i) => i.available !== false).length;
  const avgPrice = menuItems.length ? menuItems.reduce((s, i) => s + Number(i.price), 0) / menuItems.length : 0;

  // ── actions ──
  const openNew = () => setEditor({ open: true, item: null });
  const openEdit = (item) => setEditor({ open: true, item });
  const closeEditor = () => setEditor((e) => ({ ...e, open: false }));

  const save = (data) => {
    setMenuItems((prev) =>
      data.id
        ? prev.map((i) => (i.id === data.id ? data : i)) // edit
        : [...prev, { ...data, id: Date.now() }] // add
    );
    closeEditor();
  };

  const toggleAvailable = (id) =>
    setMenuItems((prev) => prev.map((i) => (i.id === id ? { ...i, available: i.available === false } : i)));

  const confirmDelete = () => {
    const index = menuItems.findIndex((i) => i.id === toDelete.id);
    setMenuItems((prev) => prev.filter((i) => i.id !== toDelete.id));
    setUndo({ item: toDelete, index });
    setToDelete(null);
  };

  const undoDelete = () => {
    setMenuItems((prev) => {
      const next = [...prev];
      next.splice(undo.index, 0, undo.item);
      return next;
    });
    setUndo(null);
  };

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '240px 1fr' }, minHeight: '100vh', bgcolor: c.cream, color: c.ink, fontFamily: fonts.body }}>
      <AdminSidebar />

      <Box component="main" sx={{ p: { xs: 2, md: 4 }, minWidth: 0 }}>
        {/* Title + primary action */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', mb: 3 }}>
          <Box>
            <Typography component="h1" sx={{ fontFamily: fonts.display, fontSize: 44, lineHeight: 1, textTransform: 'uppercase' }}>
              Menu manager
            </Typography>
            <Typography sx={{ color: c.inkSoft }}>Changes show up on the customer page instantly.</Typography>
          </Box>
          <ButtonPrimary startIcon={<AddIcon />} onClick={openNew} sx={{ ml: 'auto' }}>Add item</ButtonPrimary>
        </Box>

        {/* KPIs */}
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr 1fr', lg: 'repeat(4, 1fr)' }, mb: 3 }}>
          <KpiCard label="Items on menu" value={menuItems.length} />
          <KpiCard label="Available now" value={availableCount} tone={c.accent} />
          <KpiCard label="Sold out" value={menuItems.length - availableCount} tone={c.orange} />
          <KpiCard label="Avg. price" value={`RM${avgPrice.toFixed(0)}`} tone={c.yellow} />
        </Box>

        {/* Table */}
        <Box sx={{ bgcolor: c.paper, border: `3px solid ${c.ink}`, borderRadius: `${radius.md}px`, overflow: 'hidden' }}>
          <Box sx={{ p: 2, borderBottom: `2px solid ${c.ink}` }}>
            <TextField
              size="small"
              placeholder="Search pizzas…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              inputProps={{ 'aria-label': 'Search menu items' }}
              InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> }}
              sx={{ width: { xs: '100%', sm: 320 } }}
            />
          </Box>

          {filtered.length > 0 ? (
            <MenuTable items={filtered} onToggleAvailable={toggleAvailable} onEdit={openEdit} onDelete={setToDelete} />
          ) : (
            <Box sx={{ p: 5, textAlign: 'center' }}>
              <Typography sx={{ fontFamily: fonts.display, fontSize: 28 }}>{menuItems.length ? 'NO MATCHES' : 'YOUR MENU IS EMPTY'}</Typography>
              <Typography sx={{ color: c.inkSoft, mb: 2 }}>
                {menuItems.length ? `Nothing called "${query}".` : 'Add your first pizza to get started.'}
              </Typography>
              {!menuItems.length && <ButtonPrimary startIcon={<AddIcon />} onClick={openNew}>Add item</ButtonPrimary>}
            </Box>
          )}
        </Box>
      </Box>

      <MenuItemEditor open={editor.open} item={editor.item} onClose={closeEditor} onSave={save} />

      {/* Confirm delete */}
      <Dialog open={!!toDelete} onClose={() => setToDelete(null)}>
        <DialogTitle sx={{ fontFamily: fonts.display, fontSize: 28 }}>DELETE {toDelete?.title?.toUpperCase()}?</DialogTitle>
        <DialogContent>
          <Typography>
            It disappears from the customer menu. If it's just out for today, switch it to <strong>sold out</strong> instead.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button color="inherit" onClick={() => setToDelete(null)}>Keep it</Button>
          <ButtonPrimary onClick={confirmDelete}>Delete</ButtonPrimary>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={!!undo}
        autoHideDuration={5000}
        onClose={() => setUndo(null)}
        message={undo ? `${undo.item.title} deleted` : ''}
        action={<Button color="secondary" size="small" onClick={undoDelete}>Undo</Button>}
      />
    </Box>
  );
};

export default Admin;
