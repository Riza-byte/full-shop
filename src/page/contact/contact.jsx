import React, { useState } from 'react';
import { 
  Container, Grid, Box, Typography, TextField, Button, Paper, Stack, CircularProgress, Zoom
} from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import SendIcon from '@mui/icons-material/Send';
import useFetch from '../../hooks/useFetch';

const Contact = () => {
  const { data: contactInfo, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users/1');
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    alert("Xabaringiz uchun rahmat! Tez orada bog'lanamiz.");
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  if (loading) return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
      <CircularProgress size={50} sx={{ color: '#1a237e' }} />
    </Box>
  );

  if (error) return (
    <Container sx={{ py: 10, textAlign: 'center' }}>
      <Typography color="error" variant="h6">Ma'lumot yuklashda xato: {error}</Typography>
    </Container>
  );

  return (
    <Box sx={{ bgcolor: '#f4f6f8', py: { xs: 4, md: 10 }, minHeight: '90vh' }}>
      <Container maxWidth="lg">
        <Box sx={{ textAlign: 'center', mb: { xs: 4, md: 8 } }}>
          <Typography 
            variant="h3" 
            fontWeight="900" 
            color="#1a237e" 
            sx={{ fontSize: { xs: '2.2rem', md: '3.5rem' }, mb: 2 }}
          >
            Aloqa
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 400 }}>
            Savollaringiz bormi? Bizga yozing!
          </Typography>
        </Box>

        <Grid container spacing={4}>
          <Grid item xs={12} md={5}>
            <Stack spacing={3}>
              {[
                { icon: <PhoneIcon />, label: 'Telefon', value: contactInfo?.phone },
                { icon: <EmailIcon />, label: 'Email', value: contactInfo?.email },
                // TO'G'RILANDI: Backtick (`) qo'shildi
                { icon: <LocationOnIcon />, label: 'Manzil', value: `${contactInfo?.address?.city}, ${contactInfo?.address?.street}` }
              ].map((item, index) => (
                // TO'G'RILANDI: transitionDelay qismi backtick ichiga olindi
                <Zoom in={true} style={{ transitionDelay: `${index * 100}ms` }} key={index}>
                  <Paper 
                    elevation={0} 
                    sx={{ 
                      p: 3, 
                      borderRadius: 3, 
                      border: '1px solid #e0e0e0',
                      transition: '0.3s',
                      '&:hover': { bgcolor: '#1a237e', color: 'white', '& .MuiSvgIcon-root': { color: 'white' } }
                    }}
                  >
                    <Stack direction="row" spacing={3} alignItems="center">
                      <Box sx={{ 
                        bgcolor: '#e8eaf6', p: 1.5, borderRadius: 2, display: 'flex', 
                        color: '#1a237e', transition: '0.3s' 
                      }}>
                        {item.icon}
                      </Box>
                      <Box>
                        <Typography variant="caption" sx={{ opacity: 0.7, fontWeight: 'bold', textTransform: 'uppercase' }}>
                          {item.label}
                        </Typography>
                        <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.1rem' }, fontWeight: 600 }}>
                          {item.value}
                        </Typography>
                      </Box>
                    </Stack>
                  </Paper>
                </Zoom>
              ))}
            </Stack>
          </Grid>

          <Grid item xs={12} md={7}>
            <Paper 
              elevation={10} 
              sx={{ 
                p: { xs: 3, md: 5 }, 
                borderRadius: 5, 
                boxShadow: '0 20px 40px rgba(0,0,0,0.05)' 
              }}
            >
              <form onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField 
                      fullWidth label="Ismingiz" name="name" variant="outlined"
                      value={formData.name} onChange={handleChange} required 
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField 
                      fullWidth label="Telefon" name="phone" variant="outlined"
                      value={formData.phone} onChange={handleChange} required 
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField 
                      fullWidth label="Email (Ixtiyoriy)" name="email" type="email"
                      value={formData.email} onChange={handleChange} 
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField 
                      fullWidth label="Xabaringiz" name="message" multiline rows={4} 
                      value={formData.message} onChange={handleChange} required 
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <Button 
                      type="submit" 
                      variant="contained" 
                      fullWidth
                      size="large" 
                      endIcon={<SendIcon />}
                      sx={{ 
                        bgcolor: '#1a237e', 
                        py: 2, 
                        borderRadius: 3,
                        fontWeight: 'bold',
                        textTransform: 'none',
                        fontSize: '1.1rem',
                        '&:hover': { bgcolor: '#0d47a1' }
                      }}
                    >
                      Xabarni yuborish
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default Contact;