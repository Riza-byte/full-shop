import './menucard.css';
import { 
  Card, CardContent, CardMedia, Typography, Button, 
  CardActions, Grid, Container, Chip, Box, styled, CircularProgress, Fade
} from '@mui/material';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import React, { useContext, useMemo } from 'react'; // useMemo qo'shildi
import { useLocation } from 'react-router-dom'; // useLocation qo'shildi
import useFetch from '../../hooks/useFetch';
import { CartContext } from '../../context/CartContext';

const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  borderRadius: 20,
  transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  border: '1px solid #f0f0f0',
  '&:hover': {
    transform: 'translateY(-10px)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
    borderColor: theme.palette.primary.main,
  },
}));

const Menucard = () => {
  const { addToCart } = useContext(CartContext);
  const { search } = useLocation(); // URL dagi qidiruvni olish
  const { data: products, loading, error } = useFetch('https://fakestoreapi.com/products');

  // URL dan search so'zini ajratib olish
  const searchQuery = useMemo(() => {
    return new URLSearchParams(search).get('search')?.toLowerCase() || '';
  }, [search]);

  // Mahsulotlarni qidiruv so'zi bo'yicha saralash
  const filteredProducts = useMemo(() => {
    if (!products) return [];
    if (!searchQuery) return products;

    return products.filter(product => 
      product.title.toLowerCase().includes(searchQuery) ||
      product.category.toLowerCase().includes(searchQuery)
    );
  }, [products, searchQuery]);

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
    <Container sx={{ py: { xs: 4, md: 8 } }}>
      <Box textAlign="center" mb={6}>
        <Typography 
          variant="h3" 
          fontWeight="800" 
          sx={{ fontSize: { xs: '1.8rem', md: '2.8rem' }, color: '#1a237e' }}
        >
          {searchQuery ? `"${searchQuery}" bo'yicha natijalar` : 'Bizning Mahsulotlar'}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
          {filteredProducts.length > 0 
            ? "Sifatli mahsulotlar dunyosiga xush kelibsiz!" 
            : "Afsuski, qidiruvga mos mahsulot topilmadi."}
        </Typography>
      </Box>

      <Grid container spacing={{ xs: 2, md: 4 }}>
        {filteredProducts.map((product) => (
          <Grid item key={product.id} xs={12} sm={6} md={4} lg={3}>
            <Fade in={true} timeout={500}>
              <StyledCard elevation={0}>
                <Box sx={{ position: 'relative', bgcolor: '#fff', pt: 2 }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={product.image}
                    alt={product.title}
                    sx={{ objectFit: 'contain', transition: '0.3s', '&:hover': { transform: 'scale(1.05)' } }}
                  />
                  <Chip 
                    label={product.category} 
                    size="small"
                    sx={{ 
                      position: 'absolute', top: 10, left: 10, 
                      fontWeight: 'bold', bgcolor: 'rgba(26, 35, 126, 0.1)', color: '#1a237e' 
                    }}
                  />
                </Box>

                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Typography 
                    variant="h6" 
                    sx={{ 
                      fontWeight: 'bold', fontSize: '1rem', mb: 1,
                      display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', 
                      overflow: 'hidden', height: '3rem'
                    }}
                  >
                    {product.title}
                  </Typography>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, opacity: 0.8 }}>
                    {product.description.substring(0, 70)}...
                  </Typography>

                  <Box sx={{ mt: 'auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h5" color="primary" fontWeight="800">
                      ${product.price}
                    </Typography>
                    <Typography variant="caption" sx={{ bgcolor: '#e3f2fd', px: 1, borderRadius: 1 }}>
                      ⭐️ {product.rating?.rate}
                    </Typography>
                  </Box>
                </CardContent>

                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Button 
                    fullWidth 
                    variant="contained" 
                    startIcon={<ShoppingCartIcon />}
                    onClick={() => addToCart(product)}
                    sx={{ 
                      borderRadius: '12px', py: 1.2, fontWeight: 'bold', textTransform: 'none',
                      boxShadow: 'none', '&:hover': { boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)' }
                    }}
                  >
                    Savatga qo'shish
                  </Button>
                </CardActions>
              </StyledCard>
            </Fade>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Menucard;