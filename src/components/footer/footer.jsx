import React from 'react';
import { Box, Typography, Container, Link, Grid, Stack, IconButton } from '@mui/material';
import TelegramIcon from '@mui/icons-material/Telegram';
import InstagramIcon from '@mui/icons-material/Instagram';
import FacebookIcon from '@mui/icons-material/Facebook';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';

const Footer = () => {
  return (
    <Box sx={{ 
      bgcolor: '#1a237e', 
      color: 'white', 
      py: { xs: 4, md: 6 }, 
      mt: 'auto', 
      borderTop: '4px solid #ff4081' 
    }}>
      <Container maxWidth="lg">
        <Grid container spacing={4}>
          
          {/* 1. DO'KON HAQIDA */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              PRODUCT SHOP
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.8, lineHeight: 1.8 }}>
              Biz sizga eng so'nggi va sifatli gadjetlarni eng hamyonbop narxlarda yetkazib beramiz. 
              Sifat va ishonch — bizning asosiy maqsadimiz.
            </Typography>
          </Grid>

          {/* 2. FOYDALI LINKLAR */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Menyular
            </Typography>
            <Stack spacing={1}>
              <Link href="/" color="inherit" underline="hover">Bosh sahifa</Link>
              <Link href="/menucard" color="inherit" underline="hover">Mahsulotlar</Link>
              <Link href="/about" color="inherit" underline="hover">Biz haqimizda</Link>
              <Link href="/contact" color="inherit" underline="hover">Aloqa</Link>
            </Stack>
          </Grid>

          {/* 3. ALOQA VA IJTIMOIY TARMOQLAR */}
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Bog'lanish
            </Typography>
            <Stack spacing={1.5}>
              <Stack direction="row" spacing={1} alignItems="center">
                <PhoneIcon fontSize="small" />
                <Typography variant="body2">+998 90 123 45 67</Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <EmailIcon fontSize="small" />
                <Typography variant="body2">info@gadgetshop.uz</Typography>
              </Stack>
              <Box sx={{ mt: 1 }}>
                <IconButton color="inherit" component="a" href="https://t.me/shuyerga_link">
                  <TelegramIcon />
                </IconButton>
                <IconButton color="inherit" component="a" href="#">
                  <InstagramIcon />
                </IconButton>
                <IconButton color="inherit" component="a" href="#">
                  <FacebookIcon />
                </IconButton>
              </Box>
            </Stack>
          </Grid>
        </Grid>

        {/* COPYRIGHT QISMI */}
        <Box sx={{ 
          borderTop: '1px solid rgba(255,255,255,0.1)', 
          mt: 4, 
          pt: 3, 
          textAlign: 'center' 
        }}>
          <Typography variant="body2" sx={{ opacity: 0.6 }}>
            © {new Date().getFullYear()}  Product Shop. Barcha huquqlar himoyalangan.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;