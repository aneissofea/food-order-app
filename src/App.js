import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import theme from './theme/theme';
import { initialMenu } from './data/menu';
import Users from './pages/Users';
import Admin from './pages/Admin';

function App() {
  // The menu lives here because both pages need it:
  // Users reads it, Admin changes it.
  const [menuItems, setMenuItems] = useState(initialMenu);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<Users menuItems={menuItems} />} />
          <Route path="/admin" element={<Admin menuItems={menuItems} setMenuItems={setMenuItems} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
