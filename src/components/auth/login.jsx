
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom'; 
import { 
  Box, TextField, Button, Typography, Paper, IconButton, 
  InputAdornment, Container, CircularProgress, Alert 
} from '@mui/material';
import Visibility from '@mui/icons-material/Visibility';
import VisibilityOff from '@mui/icons-material/VisibilityOff';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';

const Login = () => {
  const navigate = useNavigate(); 
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(''); 
  const [formData, setFormData] = useState({ username: '', password: '' });

  const handleTogglePassword = () => setShowPassword(!showPassword);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');

    try {
      const response = await axios.post('https://dummyjson.com/auth/login', {
        username: formData.username,
        password: formData.password,
      });

      if (response.status === 200) {
        // Ma'lumotlarni saqlash
        localStorage.setItem('token', response.data.accessToken);
        localStorage.setItem('user', JSON.stringify(response.data));
        
        // Login muvaffaqiyatli bo'lsa, foydalanuvchini bosh sahifaga yuborish
        navigate('/'); 
        window.location.reload(); // Navbar yangilanishi uchun (oddiy usul)
      }
    } catch (error) {
      const msg = error.response?.data?.message || "Login yoki parol xato!";
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      bgcolor: '#f4f7f6',
      px: 2 // Mobil qurilmalarda chetdan ozgina joy tashlaydi
    }}>
      <Container maxWidth="xs">
        {/* Paper sx ichida mobil uchun p: 3, kompyuter uchun p: 4 qildik */}
        <Paper elevation={6} sx={{ 
          p: { xs: 3, sm: 4 }, 
          borderRadius: 4, 
          textAlign: 'center',
          boxShadow: '0 8px 32px rgba(0,0,0,0.1)' 
        }}>
          
          <Box sx={{ 
            bgcolor: '#1a237e', 
            width: 56, 
            height: 56, 
            borderRadius: '50%', 
            display: 'inline-flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            mb: 2 
          }}>
            <LockOutlinedIcon sx={{ color: 'white', fontSize: 28 }} />
          </Box>
          
          <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
            Tizimga kirish
          </Typography>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Username: <b>emilys</b> | Pass: <b>emilyspass</b>
          </Typography>

          {errorMessage && (
            <Alert severity="error" sx={{ mb: 2, textAlign: 'left', borderRadius: 2 }}>
              {errorMessage}
            </Alert>
          )}

<form onSubmit={handleSubmit}>
            <TextField
              fullWidth 
              label="Foydalanuvchi nomi"
              margin="normal" 
              required
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              disabled={loading}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
            />
            
            <TextField
              fullWidth 
              label="Parol"
              type={showPassword ? 'text' : 'password'}
              margin="normal" 
              required
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              disabled={loading}
              sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleTogglePassword} edge="end">
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit" 
              fullWidth 
              variant="contained" 
              size="large"
              disabled={loading}
              sx={{ 
                mt: 4, 
                bgcolor: '#1a237e', 
                py: 1.5, 
                borderRadius: 2, 
                textTransform: 'none',
                fontWeight: 'bold',
                '&:hover': { bgcolor: '#0d47a1' }
              }}
            >
              {loading ? <CircularProgress size={24} color="inherit" /> : "Kirish"}
            </Button>
          </form>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;