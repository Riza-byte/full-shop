import React, { useContext } from 'react';
import { 
  Container, Grid, Typography, Paper, Box, TextField, 
  Button, Divider, List, ListItem, ListItemText, IconButton 
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { CartContext } from '../../context/CartContext';

const CheckoutPage = () => {
  const { cart, totalPrice, removeFromCart } = useContext(CartContext);

  // --- TELEGRAMGA YUBORISH FUNKSIYASI ---
  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    
    // Telegram Bot sozlamalari
    const BOT_TOKEN = "7544332211:AAHh_EXAMPLE_TOKEN"; 
    const CHAT_ID = "123456789"; 

    const name = formData.get('name');
    const phone = formData.get('phone');
    const address = formData.get('address');

    // Savatdagi mahsulotlarni matn ko'rinishiga keltirish (Backticks qo'shildi)
    const productList = cart.map(item => 
      `📦 ${item.title}\n   ${item.quantity} x $${item.price} = $${(item.quantity * item.price).toFixed(2)}`
    ).join('\n\n');

    // Xabar matni (Backticks qo'shildi)
    const message = `🚀 *YANGI BUYURTMA!*\n\n` +
                    `👤 *Mijoz:* ${name}\n` +
                    `📞 *Tel:* ${phone}\n` +
                    `📍 *Manzil:* ${address}\n\n` +
                    `🛒 *Mahsulotlar:*\n${productList}\n\n` +
                    `💰 *Jami summa: $${totalPrice.toFixed(2)}*`;

    try {
      const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
          parse_mode: 'Markdown'
        })
      });

      if (response.ok) {
        alert(`Rahmat, ${name}! Buyurtmangiz Telegram orqali yuborildi.`);
      } else {
        throw new Error("Xatolik yuz berdi");
      }
    } catch (error) {
      alert("Xabar yuborishda xatolik! Internetni tekshiring.");
    }
  };

  // Shart tekshiruvi to'g'rilandi (|| qo'shildi)
  if (!cart || cart.length === 0) {
    return (
      <Container sx={{ py: 10, textAlign: 'center' }}>
        <Typography variant="h5">Savatchangiz bo'sh.</Typography>
        <Button variant="contained" href="/" sx={{ mt: 3, borderRadius: 2 }}>
          Xaridni boshlash
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 8 } }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom sx={{ mb: 4, textAlign: { xs: 'center', md: 'left' } }}>
        Rasmiylashtirish
      </Typography>

      <Grid container spacing={4} direction={{ xs: 'column-reverse', md: 'row' }}>
        <Grid item xs={12} md={7}>
          <Paper elevation={4} sx={{ p: { xs: 3, md: 4 }, borderRadius: 4 }}>
            <Typography variant="h6" fontWeight="600" gutterBottom>Yetkazib berish</Typography>
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField fullWidth label="Ismingiz" name="name" required variant="filled" />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Telefon" name="phone" required variant="filled" />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Manzil" name="address" multiline rows={3} required variant="filled" />
                </Grid>
              </Grid>
              <Button 
                type="submit" 
                fullWidth 
                variant="contained" 
                color="primary" 
                size="large" 
                sx={{ mt: 4, py: 2, borderRadius: 3, fontWeight: 'bold', fontSize: '1.1rem' }}
              >
                Buyurtmani tasdiqlash
              </Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper elevation={2} sx={{ p: 3, borderRadius: 4, bgcolor: '#fafafa', border: '1px solid #eee' }}>
            <Typography variant="h6" fontWeight="600" gutterBottom>Sizning buyurtmangiz</Typography>
            <List disablePadding>
              {cart.map((item) => (
                <ListItem key={item.id} sx={{ py: 2, px: 0 }}>
                  <ListItemText 
                    primary={<Typography fontWeight="500">{item.title}</Typography>}
                    secondary={`${item.quantity} dona`} 
                  />
                  <Typography variant="body1" fontWeight="bold">
                    ${(item.price * (item.quantity || 1)).toFixed(2)}
                  </Typography>
                  <IconButton onClick={() => removeFromCart(item.id)} color="error" size="small" sx={{ ml: 1 }}>
                    <DeleteIcon />
                  </IconButton>
                </ListItem>
              ))}
              <Divider sx={{ my: 2 }} />
              <ListItem sx={{ px: 0 }}>
                <Typography variant="h6" fontWeight="bold">Jami:</Typography>
                <Box sx={{ flexGrow: 1 }} />
                <Typography variant="h5" color="primary" fontWeight="900">
                  ${totalPrice?.toFixed(2)}
                </Typography>
              </ListItem>
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default CheckoutPage;