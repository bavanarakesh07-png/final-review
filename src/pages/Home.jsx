import { Container, Typography, Grid, Card, CardContent, CardMedia, Button, Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { School, MenuBook, Nature as EcoIcon } from '@mui/icons-material';

const Home = () => {
  const features = [
    {
      title: 'Interactive Lessons',
      description: 'Learn about sustainable living through engaging, interactive content.',
      icon: <School fontSize="large" color="primary" />,
      link: '/lessons'
    },
    {
      title: 'Eco Projects',
      description: 'Participate in hands-on projects to make a real difference.',
      icon: <EcoIcon fontSize="large" color="primary" />,
      link: '/projects'
    },
    {
      title: 'Sustainability Resources',
      description: 'Access a comprehensive library of sustainability resources.',
      icon: <MenuBook fontSize="large" color="primary" />,
      link: '/resources'
    }
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4, textAlign: 'center' }}>
        <Typography variant="h2" component="h1" gutterBottom>
          Sustainable Living Education
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph>
          Learn how to live sustainably and make a positive impact on our planet
        </Typography>
        <Button 
          variant="contained" 
          color="primary" 
          size="large" 
          component={RouterLink} 
          to="/lessons"
          sx={{ mt: 2 }}
        >
          Start Learning
        </Button>
      </Box>

      <Box sx={{ my: 6 }}>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item key={index} xs={12} md={4}>
              <Card 
                sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  transition: '0.3s',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: 6
                  }
                }}
              >
                <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
                  {feature.icon}
                </Box>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h5" component="h2" align="center">
                    {feature.title}
                  </Typography>
                  <Typography align="center">
                    {feature.description}
                  </Typography>
                </CardContent>
                <Box sx={{ p: 2, display: 'flex', justifyContent: 'center' }}>
                  <Button 
                    variant="outlined" 
                    color="primary" 
                    component={RouterLink} 
                    to={feature.link}
                  >
                    Learn More
                  </Button>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Box sx={{ my: 6, bgcolor: 'background.paper', p: 4, borderRadius: 2 }}>
        <Typography variant="h4" gutterBottom align="center">
          Why Sustainable Living Matters
        </Typography>
        <Typography paragraph align="center">
          Sustainable living is about making choices that reduce our environmental impact and preserve natural resources for future generations. By adopting sustainable practices, we can help combat climate change, reduce pollution, and create a healthier planet for all.
        </Typography>
        <Typography paragraph align="center">
          Our platform provides the knowledge and tools you need to make sustainable choices in your everyday life, from reducing waste and conserving energy to supporting eco-friendly products and initiatives.
        </Typography>
      </Box>
    </Container>
  );
};

export default Home;