import React from 'react';
import {
  Box, Typography, IconButton, Switch, Chip, Table, TableHead, TableRow, TableCell, TableBody, Tooltip,
} from '@mui/material';
import EditIcon from '@mui/icons-material/EditOutlined';
import DeleteIcon from '@mui/icons-material/DeleteOutline';
import { useBrand } from '../brand';

const MenuTable = ({ items, onToggleAvailable, onEdit, onDelete }) => {
  const { c } = useBrand();

  return (
    <Box sx={{ overflowX: 'auto' }}>
      <Table sx={{ minWidth: 680 }}>
        <TableHead>
          <TableRow sx={{ '& th': { fontWeight: 700, textTransform: 'uppercase', fontSize: 12, letterSpacing: '.08em', color: c.inkSoft } }}>
            <TableCell>Item</TableCell>
            <TableCell>Category</TableCell>
            <TableCell align="right">Price</TableCell>
            <TableCell align="center">Available</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {items.map((item) => {
            const soldOut = item.available === false;
            return (
              <TableRow key={item.id} hover>
                <TableCell>
                  <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', opacity: soldOut ? 0.5 : 1 }}>
                    <Box component="img" src={item.image} alt="" sx={{ width: 48, height: 48, borderRadius: '8px', objectFit: 'cover', border: `2px solid ${c.ink}`, flexShrink: 0 }} />
                    <Box>
                      <Typography sx={{ fontWeight: 700 }}>{item.title}</Typography>
                      <Typography sx={{ fontSize: 13, color: c.inkSoft }}>{item.description}</Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell><Chip size="small" label={item.category} variant="outlined" /></TableCell>
                <TableCell align="right" sx={{ fontWeight: 700 }}>RM{Number(item.price).toFixed(2)}</TableCell>
                <TableCell align="center">
                  <Switch
                    checked={!soldOut}
                    onChange={() => onToggleAvailable(item.id)}
                    inputProps={{ 'aria-label': `${item.title} available` }}
                  />
                </TableCell>
                <TableCell align="right">
                  <Tooltip title="Edit">
                    <IconButton aria-label={`Edit ${item.title}`} onClick={() => onEdit(item)}><EditIcon /></IconButton>
                  </Tooltip>
                  <Tooltip title="Delete">
                    <IconButton aria-label={`Delete ${item.title}`} onClick={() => onDelete(item)}><DeleteIcon /></IconButton>
                  </Tooltip>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </Box>
  );
};

export default MenuTable;
