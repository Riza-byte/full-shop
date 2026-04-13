import React, { useContext, useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  AppBar, Toolbar, Typography, Button, Stack, Container, Badge,
  IconButton, Box, Menu, MenuItem, Avatar, Grid, TextField, InputAdornment
} from '@mui/material';

import DevicesIcon from '@mui/icons-material/Devices';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import SearchIcon from '@mui/icons-material/Search';
import { CartContext } from '../../context/CartContext';

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();
  const location = useLocation();
  
  const user = JSON.parse(localStorage.getItem('user'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  // URL dagi search parametrini olish va inputga set qilish
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchParam = params.get('search');
    if (searchParam) {
      setSearchTerm(searchParam);
    } else {
      setSearchTerm('');
    }
  }, [location.pathname, location.search]);

  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    window.location.reload();
  };

  // ASOSIY O'ZGARISH: executeSearch mantiig'i
  const executeSearch = () => {
    const currentPath = location.pathname; // Hozirgi turgan sahifa (/ yoki /menucard)
    
    if (searchTerm.trim() !== '') {
      // Qaysi sahifada bo'lsa, o'sha pathga qidiruv so'zini qo'shib navigate qiladi
      navigate(`${currentPath}?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      // Agar input bo'sh bo'lsa, qidiruv parametrini olib tashlaydi
      navigate(currentPath);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeSearch();
    }
  };

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Products', path: '/menucard' },
    { label: 'About', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <AppBar position="sticky" elevation={0} sx={{ backgroundColor: '#1a237e' }}>
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: '64px' }}>
            
            <IconButton
              color="inherit"
              onClick={() => setMobileOpen(true)}
              sx={{ mr: 2, display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>

            <Stack 
              component={Link} to="/" 
              direction="row" alignItems="center" 
              sx={{ textDecoration: 'none', color: 'white', flexGrow: 1 }}
            >
              <DevicesIcon sx={{ mr: 1, display: { xs: 'none', sm: 'block' } }} />
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                GADGET-SHOP
              </Typography>
            </Stack>

            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              {navItems.map((item) => (
                <Button 
                  key={item.label} 
                  component={Link} to={item.path} 
                  color="inherit" 
                  sx={{ px: 2, textTransform: 'none' }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>

            <Stack direction="row" spacing={1} alignItems="center" sx={{ ml: 2 }}>
              <IconButton component={Link} to="/cart" color="inherit">
                <Badge badgeContent={cart.length} color="error">
                  <ShoppingCartIcon />
                </Badge>
              </IconButton>

              {user ? (
                <Box sx={{ flexGrow: 0 }}>
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0, ml: 1 }}>
                    <Avatar alt={user.firstName} src={user.image} sx={{ border: '2px solid white' }} />
                  </IconButton>
                  <Menu
                    sx={{ mt: '45px' }}
                    anchorEl={anchorElUser}
                    open={Boolean(anchorElUser)}
                    onClose={handleCloseUserMenu}
                  >
                    <MenuItem onClick={handleLogout}>
                      <LogoutIcon fontSize="small" sx={{ mr: 1 }} />
                      <Typography textAlign="center">Chiqish</Typography>
                    </MenuItem>
                  </Menu>
                </Box>
              ) : (
                <Button variant="contained" color="secondary" component={Link} to="/login">
                  Kirish
                </Button>
              )}
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Container maxWidth="lg" sx={{ mt: 3 }}>
        <Grid container justifyContent="center">
          <Grid item xs={12} md={8}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Mahsulotlarni qidirish..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={handleKeyDown}
              InputProps={{
                startAdornment: (  
                  <InputAdornment position="start">
                    <IconButton onClick={executeSearch} size="small">
                      <SearchIcon sx={{ color: '#6366f1' }} />
                    </IconButton>
                  </InputAdornment>
                ),
                sx: { 
                  bgcolor: '#f1f5f9', 
                  borderRadius: 4,
                  "& fieldset": { border: 'none' },
                  boxShadow: '0px 2px 4px rgba(0,0,0,0.05)'
                }
              }}
            />
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default Navbar;