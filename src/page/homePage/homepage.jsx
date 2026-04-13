import React, { useContext, useMemo } from 'react'; // useMemo qo'shildi
import { useLocation } from 'react-router-dom'; // useLocation qo'shildi
import { 
  Container, Grid, Typography, Card, CardContent, CardMedia, 
  Button, Box, CircularProgress, Fade 
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import useFetch from '../../hooks/useFetch';
import { CartContext } from '../../context/CartContext';

const HomePage = () => {
  const { addToCart } = useContext(CartContext);
  const { search } = useLocation(); // URL dagi qidiruv qismini olish
  
  // API dan hamma mahsulotlarni olamiz
  const { data, loading, error } = useFetch('https://dummyjson.com/products?limit=100');

  // URL dan 'search' parametrini ajratib olish
  const searchQuery = useMemo(() => {
    return new URLSearchParams(search).get('search')?.toLowerCase() || '';
  }, [search]);

  // Mahsulotlarni qidiruv so'zi bo'yicha filtrlash
  const filteredProducts = useMemo(() => {
    if (!data?.products) return [];
    if (!searchQuery) return data.products.slice(0, 8); // Agar qidirilmasa, faqat 8 tasini ko'rsatish

    return data.products.filter(product => 
      product.title.toLowerCase().includes(searchQuery) ||
      product.description.toLowerCase().includes(searchQuery)
    );
  }, [data, searchQuery]);

  if (loading) return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="70vh">
      <CircularProgress size={60} thickness={4} />
    </Box>
  );

  if (error) return (
    <Container sx={{ py: 10, textAlign: 'center' }}>
      <Typography color="error" variant="h6">Xato yuz berdi: {error}</Typography>
    </Container>
  );

  return (
    <Box className="home-wrapper" sx={{ bgcolor: '#fbfbfb', minHeight: '100vh' }}>
      <Container sx={{ py: { xs: 4, md: 8 } }}>
        <Typography 
          variant="h3" 
          textAlign="center" 
          fontWeight="900" 
          mb={6}
          sx={{ 
            fontSize: { xs: '1.8rem', md: '3rem' },
            color: '#1a237e' 
          }}
        >
          {searchQuery ? `"${searchQuery}" bo'yicha natijalar` : 'Premium Mahsulotlar'}
        </Typography>

        <Grid container spacing={{ xs: 2, md: 3 }}>
          {filteredProducts.length > 0 ? (
            filteredProducts.map((item) => (
              <Grid item key={item.id} xs={12} sm={6} md={4} lg={3}>
                <Fade in={true} timeout={500}>
                  <Card sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column', 
                    borderRadius: 5,
                    transition: '0.3s',
                    border: '1px solid #eee',
                    '&:hover': {
                      boxShadow: '0 12px 24px rgba(0,0,0,0.1)',
                      transform: 'translateY(-5px)'
                    }
                  }}>
                    <CardMedia
                      component="img"
                      height="220"
                      image={item.thumbnail}
                      alt={item.title}
                      sx={{ 
                        p: 2,
                        objectFit: 'contain', 
                        bgcolor: '#fff' 
                      }}
                    />
                    <CardContent sx={{ flexGrow: 1, pt: 0 }}>
                      <Typography 
                        gutterBottom 
                        variant="h6" 
                        sx={{ fontSize: '1.1rem', fontWeight: 'bold', minHeight: '54px' }}
                      >
                        {item.title}
                      </Typography>
                      
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                        {item.description.substring(0, 60)}...
                      </Typography>
                      
                      <Box display="flex" justifyContent="space-between" alignItems="center" mt="auto">
                        <Typography variant="h6" sx={{ color: '#1a237e', fontWeight: '800' }}>
                          ${item.price}
                        </Typography>
                        
                        <Button 
                          variant="contained" 
                          onClick={() => addToCart(item)}
                          sx={{ 
                            minWidth: '48px', 
                            borderRadius: '12px',
                            bgcolor: '#1a237e',
                            '&:hover': { bgcolor: '#0d47a1' }
                          }}
                        >
                          <ShoppingCartIcon fontSize="small" />
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Fade>
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Typography textAlign="center" variant="h6" sx={{ mt: 5, color: 'text.secondary' }}>
                Hech narsa topilmadi...
              </Typography>
            </Grid>
          )}
        </Grid>
      </Container>
    </Box>
  );
};

export default HomePage;