import React from 'react';
import { 
  Container, Typography, Grid, Card, CardContent, Avatar, 
  Box, CircularProgress, Paper, Divider 
} from '@mui/material';
import useFetch from '../../hooks/useFetch';

const AboutPage = () => {
  // Ma'lumotlarni olish
  const { data: team, loading, error } = useFetch('https://jsonplaceholder.typicode.com/users?_limit=4');

  if (loading) return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
      <CircularProgress size={60} thickness={4} />
    </Box>
  );

  if (error) return (
    <Container sx={{ py: 10, textAlign: 'center' }}>
      <Typography color="error" variant="h6">Xato yuz berdi: {error}</Typography>
    </Container>
  );

  return (
    <Container sx={{ py: { xs: 4, md: 10 } }}>
      {/* 1. Sarlavha qismi */}
      <Box textAlign="center" mb={8}>
        <Typography 
          variant="h3" 
          fontWeight="bold" 
          gutterBottom 
          sx={{ fontSize: { xs: '2rem', md: '3.5rem' }, color: '#1a237e' }}
        >
          Biz haqimizda
        </Typography>
        <Typography 
          variant="h6" 
          color="text.secondary" 
          sx={{ maxWidth: '700px', mx: 'auto', px: 2, fontWeight: 400 }}
        >
          Bizning jamoa har doim eng so'nggi texnologiyalar va yuqori sifatli xizmat bilan sizning muammolaringizga yechim topishga tayyor!
        </Typography>
        <Divider sx={{ width: '80px', height: '4px', bgcolor: '#ff4081', mx: 'auto', mt: 3, borderRadius: 2 }} />
      </Box>

      {/* 2. Jamoa a'zolari gridi */}
      <Grid container spacing={4}>
        {team?.map((member) => (
          <Grid item key={member.id} xs={12} sm={6} md={3}>
            <Card 
              elevation={0}
              sx={{ 
                textAlign: 'center', 
                p: 3, 
                borderRadius: 4, 
                border: '1px solid #eee',
                transition: '0.3s',
                '&:hover': {
                  boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                  transform: 'translateY(-5px)',
                  borderColor: '#1a237e'
                }
              }}
            >
              <Avatar 
                // XATOLIK TO'G'RILANDI: ` ` (Backticks) qo'shildi
                src={`https://i.pravatar.cc/150?u=${member.id}`} 
                sx={{ 
                  width: 120, 
                  height: 120, 
                  mx: 'auto', 
                  mb: 3,
                  border: '4px solid #f0f2f5',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
                }}
              />
              <CardContent sx={{ p: 0 }}>
                <Typography variant="h6" fontWeight="bold" sx={{ mb: 0.5 }}>
                  {member.name}
                </Typography>
                <Typography variant="body2" color="primary" fontWeight="600" sx={{ mb: 1, textTransform: 'uppercase', letterSpacing: 1 }}>
                  IT Mutaxassis
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {/* member.company.bs - obyekt ichidagi qiymatni chiqarish */}
                  {member.company?.bs}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* 3. Missiya qismi */}
      <Paper sx={{ mt: 10, p: { xs: 3, md: 6 }, bgcolor: '#1a237e', color: 'white', borderRadius: 6 }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Bizning missiyamiz
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9 }}>
              Dunyo bo'ylab insonlarga eng sifatli raqamli gadjetlarni yetkazib berish va ularning hayotini osonlashtirish. Biz faqat mahsulot sotmaymiz, biz ishonchli xizmatni taklif etamiz.
            </Typography>
          </Grid>
          <Grid item xs={12} md={6} textAlign="center">
            <Box component="img" 
              src="https://img.freepik.com/free-vector/teamwork-concept-illustration_114360-1248.jpg" 
              alt="Teamwork" 
              sx={{ width: '100%', maxWidth: '300px', borderRadius: 4, bgcolor: 'white' }} 
            />
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default AboutPage;