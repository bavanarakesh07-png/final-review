import { useState } from 'react';
import { Container, Typography, Grid, Card, CardContent, CardMedia, CardActionArea, Box, Chip, TextField, InputAdornment } from '@mui/material';
import { Search } from '@mui/icons-material';

const Projects = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const projects = [
    {
      id: 1,
      title: 'DIY Solar Phone Charger',
      category: 'energy',
      difficulty: 'beginner',
      duration: '2-3 hours',
      materials: ['Small solar panel', 'USB charging module', 'Battery pack', 'Enclosure'],
      image: 'src/assets/images/lesson1.svg'
    },
    {
      id: 2,
      title: 'Home Composting System',
      category: 'waste',
      difficulty: 'beginner',
      duration: '1-2 hours',
      materials: ['Plastic bin', 'Drill', 'Soil', 'Food scraps'],
      image: 'src/assets/images/lesson1.svg'
    },
    {
      id: 3,
      title: 'Upcycled Plastic Bottle Planter',
      category: 'waste',
      difficulty: 'beginner',
      duration: '30 minutes',
      materials: ['Plastic bottles', 'Scissors', 'Soil', 'Seeds'],
      image: 'src/assets/images/lesson1.svg'
    },
    {
      id: 4,
      title: 'DIY Rain Barrel',
      category: 'water',
      difficulty: 'intermediate',
      duration: '3-4 hours',
      materials: ['55-gallon drum', 'Spigot kit', 'Downspout diverter', 'Mesh screen'],
      image: 'src/assets/images/lesson1.svg'
    },
    {
      id: 5,
      title: 'Window Farm Hydroponics',
      category: 'food',
      difficulty: 'advanced',
      duration: '5-6 hours',
      materials: ['Plastic bottles', 'Tubing', 'Air pump', 'Growing medium', 'Seeds'],
      image: 'src/assets/images/hydroponics.svg'
    },
    {
      id: 6,
      title: 'Bicycle Generator',
      category: 'energy',
      difficulty: 'advanced',
      duration: '8+ hours',
      materials: ['Bicycle', 'DC motor', 'Belt', 'Voltage regulator', 'Battery'],
      image: 'src/assets/images/bicycle.svg'
    }
  ];

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredProjects = projects.filter(project => 
    project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.difficulty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Eco-Friendly Projects
        </Typography>
        <Typography variant="body1" paragraph>
          Explore these DIY projects to reduce your environmental footprint and live more sustainably.
        </Typography>
        
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
          <TextField
            label="Search Projects"
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={handleSearch}
            sx={{ width: { xs: '100%', sm: '300px' }, mb: { xs: 2, sm: 0 } }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
          />
        </Box>
        
        <Grid container spacing={3}>
          {filteredProjects.map((project) => (
            <Grid item xs={12} sm={6} md={4} key={project.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardActionArea>
                  <CardMedia
                    component="img"
                    height="140"
                    image={project.image}
                    alt={project.title}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h6" component="div">
                      {project.title}
                    </Typography>
                    <Box sx={{ mb: 1 }}>
                      <Chip 
                        label={project.category} 
                        size="small" 
                        color="primary" 
                        sx={{ mr: 1, mb: 1 }} 
                      />
                      <Chip 
                        label={project.difficulty} 
                        size="small" 
                        color={
                          project.difficulty === 'beginner' ? 'success' : 
                          project.difficulty === 'intermediate' ? 'warning' : 'error'
                        }
                        sx={{ mr: 1, mb: 1 }} 
                      />
                      <Chip 
                        label={project.duration} 
                        size="small" 
                        variant="outlined"
                        sx={{ mb: 1 }} 
                      />
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      Materials: {project.materials.join(', ')}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};

export default Projects;