import { useState, useEffect } from 'react';
import { Container, Typography, Grid, Card, CardContent, CardMedia, CardActions, Button, Box, TextField, InputAdornment, MenuItem, FormControl, InputLabel, Select } from '@mui/material';
import { Search, FilterList } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Lessons = () => {
  const { user } = useAuth();
  const [lessons, setLessons] = useState([]);
  const [filteredLessons, setFilteredLessons] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    // In a real app, fetch lessons from API
    const mockLessons = [
      {
        id: 1,
        title: 'Introduction to Renewable Energy',
        description: 'Learn about different types of renewable energy sources and their benefits.',
        category: 'energy',
        difficulty: 'beginner',
        duration: '30 min',
        image: 'src/assets/images/lesson1.svg',
        completed: user ? Math.random() > 0.5 : false
      },
      {
        id: 2,
        title: 'Waste Reduction Strategies',
        description: 'Practical tips for reducing waste in your daily life.',
        category: 'waste',
        difficulty: 'beginner',
        duration: '45 min',
        image: 'src/assets/images/lesson1.svg',
        completed: user ? Math.random() > 0.5 : false
      },
      {
        id: 3,
        title: 'Sustainable Food Choices',
        description: 'How your food choices impact the environment and what you can do about it.',
        category: 'food',
        difficulty: 'intermediate',
        duration: '60 min',
        image: 'src/assets/images/lesson1.svg',
        completed: user ? Math.random() > 0.5 : false
      },
      {
        id: 4,
        title: 'Water Conservation Techniques',
        description: 'Learn how to reduce water usage and protect this precious resource.',
        category: 'water',
        difficulty: 'beginner',
        duration: '40 min',
        image: 'https://source.unsplash.com/random/300x200/?water',
        completed: user ? Math.random() > 0.5 : false
      },
      {
        id: 5,
        title: 'Sustainable Transportation',
        description: 'Explore eco-friendly transportation options and their environmental impact.',
        category: 'transport',
        difficulty: 'intermediate',
        duration: '50 min',
        image: 'https://source.unsplash.com/random/300x200/?bicycle',
        completed: user ? Math.random() > 0.5 : false
      },
      {
        id: 6,
        title: 'Green Building Principles',
        description: 'Understanding sustainable architecture and eco-friendly building materials.',
        category: 'housing',
        difficulty: 'advanced',
        duration: '75 min',
        image: 'https://source.unsplash.com/random/300x200/?green-building',
        completed: user ? Math.random() > 0.5 : false
      }
    ];
    
    setLessons(mockLessons);
    setFilteredLessons(mockLessons);
  }, [user]);

  useEffect(() => {
    let result = lessons;
    
    // Apply search filter
    if (searchTerm) {
      result = result.filter(lesson => 
        lesson.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        lesson.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    // Apply category filter
    if (filter !== 'all') {
      result = result.filter(lesson => lesson.category === filter);
    }
    
    setFilteredLessons(result);
  }, [searchTerm, filter, lessons]);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleFilterChange = (event) => {
    setFilter(event.target.value);
  };

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'energy', label: 'Energy' },
    { value: 'waste', label: 'Waste Management' },
    { value: 'food', label: 'Food' },
    { value: 'water', label: 'Water' },
    { value: 'transport', label: 'Transportation' },
    { value: 'housing', label: 'Housing' }
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Sustainable Living Lessons
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" paragraph>
          Explore our collection of interactive lessons on sustainable living practices.
        </Typography>
        
        {/* Search and Filter */}
        <Box sx={{ mb: 4, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
          <TextField
            fullWidth
            label="Search Lessons"
            variant="outlined"
            value={searchTerm}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
          />
          
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel id="category-filter-label">Category</InputLabel>
            <Select
              labelId="category-filter-label"
              id="category-filter"
              value={filter}
              label="Category"
              onChange={handleFilterChange}
              startAdornment={
                <InputAdornment position="start">
                  <FilterList />
                </InputAdornment>
              }
            >
              {categories.map((category) => (
                <MenuItem key={category.value} value={category.value}>
                  {category.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
        
        {/* Lessons Grid */}
        <Grid container spacing={4}>
          {filteredLessons.length > 0 ? (
            filteredLessons.map((lesson) => (
              <Grid item key={lesson.id} xs={12} sm={6} md={4}>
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
                  <CardMedia
                    component="img"
                    height="140"
                    image={lesson.image}
                    alt={lesson.title}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography gutterBottom variant="h5" component="h2">
                      {lesson.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {lesson.description}
                    </Typography>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                      <Typography variant="body2" color="text.secondary">
                        Difficulty: {lesson.difficulty}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {lesson.duration}
                      </Typography>
                    </Box>
                    {user && lesson.completed && (
                      <Typography variant="body2" color="success.main">
                        Completed
                      </Typography>
                    )}
                  </CardContent>
                  <CardActions>
                    <Button 
                      size="small" 
                      color="primary" 
                      component={RouterLink} 
                      to={`/lessons/${lesson.id}`}
                    >
                      {user && lesson.completed ? 'Review' : 'Start Learning'}
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="h6">
                  No lessons found matching your criteria.
                </Typography>
                <Button 
                  variant="contained" 
                  color="primary" 
                  onClick={() => { setSearchTerm(''); setFilter('all'); }}
                  sx={{ mt: 2 }}
                >
                  Clear Filters
                </Button>
              </Box>
            </Grid>
          )}
        </Grid>
      </Box>
    </Container>
  );
};

export default Lessons;