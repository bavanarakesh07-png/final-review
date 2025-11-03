import { useState } from 'react';
import { Container, Typography, Grid, Card, CardContent, Box, Chip, TextField, InputAdornment, Link, Divider } from '@mui/material';
import { Search, Book, Link as LinkIcon, VideoLibrary } from '@mui/icons-material';

const Resources = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const resources = [
    {
      id: 1,
      title: 'The Sustainable Living Handbook',
      category: 'book',
      description: 'A comprehensive guide to sustainable living practices for beginners.',
      link: 'https://example.com/sustainable-handbook',
      tags: ['beginner', 'overview']
    },
    {
      id: 2,
      title: 'Renewable Energy Explained',
      category: 'article',
      description: 'An in-depth article explaining different renewable energy sources and their benefits.',
      link: 'https://example.com/renewable-energy',
      tags: ['energy', 'technical']
    },
    {
      id: 3,
      title: 'Zero Waste Home',
      category: 'book',
      description: 'Learn how to reduce waste in your household and live a zero-waste lifestyle.',
      link: 'https://example.com/zero-waste',
      tags: ['waste', 'lifestyle']
    },
    {
      id: 4,
      title: 'Sustainable Food Choices',
      category: 'video',
      description: 'A documentary exploring the environmental impact of different food choices.',
      link: 'https://example.com/sustainable-food',
      tags: ['food', 'documentary']
    },
    {
      id: 5,
      title: 'Water Conservation Techniques',
      category: 'article',
      description: 'Practical tips for reducing water usage in your home and garden.',
      link: 'https://example.com/water-conservation',
      tags: ['water', 'practical']
    },
    {
      id: 6,
      title: 'Sustainable Transportation Guide',
      category: 'article',
      description: 'Exploring eco-friendly transportation options and their benefits.',
      link: 'https://example.com/sustainable-transport',
      tags: ['transport', 'guide']
    },
    {
      id: 7,
      title: 'Green Building Principles',
      category: 'video',
      description: 'Learn about sustainable architecture and building practices.',
      link: 'https://example.com/green-building',
      tags: ['housing', 'technical']
    },
    {
      id: 8,
      title: 'Sustainable Living Podcast',
      category: 'podcast',
      description: 'Weekly discussions about sustainable living practices and interviews with experts.',
      link: 'https://example.com/sustainable-podcast',
      tags: ['lifestyle', 'interviews']
    }
  ];

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredResources = resources.filter(resource => 
    resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getCategoryIcon = (category) => {
    switch(category) {
      case 'book':
        return <Book />;
      case 'video':
        return <VideoLibrary />;
      default:
        return <LinkIcon />;
    }
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Sustainability Resources
        </Typography>
        <Typography variant="body1" paragraph>
          Explore our curated collection of books, articles, videos, and other resources to deepen your knowledge about sustainable living.
        </Typography>
        
        <Box sx={{ mb: 4 }}>
          <TextField
            label="Search Resources"
            variant="outlined"
            size="small"
            fullWidth
            value={searchTerm}
            onChange={handleSearch}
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
          {filteredResources.map((resource) => (
            <Grid item xs={12} sm={6} md={4} key={resource.id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    {getCategoryIcon(resource.category)}
                    <Typography variant="h6" component="div" sx={{ ml: 1 }}>
                      {resource.title}
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 1 }} />
                  <Typography variant="body2" color="text.secondary" paragraph>
                    {resource.description}
                  </Typography>
                  <Box sx={{ mb: 2 }}>
                    {resource.tags.map((tag) => (
                      <Chip 
                        key={tag}
                        label={tag} 
                        size="small" 
                        variant="outlined"
                        sx={{ mr: 0.5, mb: 0.5 }} 
                      />
                    ))}
                  </Box>
                  <Link href={resource.link} target="_blank" rel="noopener noreferrer">
                    View Resource
                  </Link>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};

export default Resources;