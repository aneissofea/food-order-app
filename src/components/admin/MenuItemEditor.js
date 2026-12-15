// Add / edit form in a side drawer, with a live preview of the customer card.
import React, { useEffect, useState } from 'react';
import { Box, Typography, Button, Switch, TextField, MenuItem, Drawer, InputAdornment, Stack } from '@mui/material';
import { fonts } from '../../theme/tokens';
import { useBrand, CheckerStrip } from '../brand';
import ButtonPrimary from '../ui/buttons/ButtonPrimary';
import MenuCard from '../MenuCard';
import { CATEGORIES } from '../../data/menu';

export const EMPTY_ITEM = { title: '', description: '', price: '', category: 'Classic', image: '', available: true };

const validate = (f) => {
  const e = {};
  if (!f.title.trim()) e.title = 'Give it a name';
  if (!f.description.trim()) e.description = 'One short line is enough';
  if (!(Number(f.price) > 0)) e.price = 'Price must be more than 0';
  if (!f.image) e.image = 'Add an image URL or upload one';
  return e;
};

// `item` = the item being edited, or null for a new one.
const MenuItemEditor = ({ open, item, onClose, onSave }) => {
  const { c } = useBrand();
  const [form, setForm] = useState(EMPTY_ITEM);
  const [errors, setErrors] = useState({});

  // Reset the form every time the drawer opens
  useEffect(() => {
    if (open) {
      setForm(item ? { ...item } : EMPTY_ITEM);
      setErrors({});
    }
  }, [open, item]);

  const submit = (e) => {
    e.preventDefault(); // stop the browser reloading the page
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    onSave({ ...form, title: form.title.trim(), description: form.description.trim(), price: Number(form.price) });
  };

  const onUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setForm((f) => ({ ...f, image: reader.result }));
    reader.readAsDataURL(file);
  };

  // Small helper so each TextField doesn't repeat value/onChange/error/helperText
  const field = (name) => ({
    value: form[name],
    onChange: (e) => setForm((f) => ({ ...f, [name]: e.target.value })),
    error: !!errors[name],
    helperText: errors[name],
    fullWidth: true,
  });

  const isUpload = form.image.startsWith('data:');

  return (
    <Drawer anchor="right" open={open} onClose={onClose} PaperProps={{ sx: { width: { xs: '100%', md: 760 }, bgcolor: c.cream, color: c.ink } }}>
      <CheckerStrip a={c.cream} b={c.orange} height={16} size={16} />
      <Box component="form" onSubmit={submit} noValidate sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 300px' }, gap: 4, p: 3 }}>
        <Stack spacing={2}>
          <Typography component="h2" sx={{ fontFamily: fonts.display, fontSize: 36, textTransform: 'uppercase' }}>
            {item ? 'Edit item' : 'New item'}
          </Typography>
          <TextField label="Name" {...field('title')} />
          <TextField label="Description" multiline minRows={2} {...field('description')} />
          <Stack direction="row" spacing={2}>
            <TextField
              label="Price"
              type="number"
              {...field('price')}
              InputProps={{ startAdornment: <InputAdornment position="start">RM</InputAdornment> }}
            />
            <TextField select label="Category" {...field('category')}>
              {CATEGORIES.map((cat) => <MenuItem key={cat} value={cat}>{cat}</MenuItem>)}
            </TextField>
          </Stack>
          <TextField
            label="Image URL"
            {...field('image')}
            value={isUpload ? '' : form.image}
            placeholder={isUpload ? 'Using uploaded photo' : 'https://…'}
          />
          <Button component="label" variant="outlined" color="inherit" sx={{ alignSelf: 'flex-start', borderWidth: 2 }}>
            {isUpload ? 'Change uploaded photo' : '…or upload a photo'}
            <input hidden type="file" accept="image/*" onChange={onUpload} />
          </Button>
          <Stack direction="row" alignItems="center" spacing={1}>
            <Switch checked={form.available} onChange={(e) => setForm((f) => ({ ...f, available: e.target.checked }))} />
            <Typography>Available to order</Typography>
          </Stack>
          <Stack direction="row" spacing={1.5} sx={{ pt: 1 }}>
            <ButtonPrimary type="submit" size="large">{item ? 'Save changes' : 'Add to menu'}</ButtonPrimary>
            <Button onClick={onClose} color="inherit">Cancel</Button>
          </Stack>
        </Stack>

        <Box>
          <Typography sx={{ fontWeight: 700, fontSize: 12, letterSpacing: '.12em', color: c.inkSoft, mb: 1.5 }}>LIVE PREVIEW</Typography>
          <MenuCard preview item={{ ...form, id: 'preview' }} />
        </Box>
      </Box>
    </Drawer>
  );
};

export default MenuItemEditor;
