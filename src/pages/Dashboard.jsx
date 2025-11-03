import { useState, useEffect } from 'react';
import { Container, Typography, Grid, Paper, Box, LinearProgress, Card, CardContent, Button } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { Link as RouterLink } from 'react-router-dom';

// Register ChartJS components
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Dashboard = () => {
  const { user } = useAuth();
  const [userProgress, setUserProgress] = useState({
    completedLessons: 0,
    totalLessons: 10,
    completedProjects: 0,
    totalProjects: 5,
    ecoImpact: 0
  });

  useEffect(() => {
    // In a real app, fetch user progress from API or localStorage
    const storedProgress = localStorage.getItem(`userProgress_${user.id}`);
    if (storedProgress) {
      setUserProgress(JSON.parse(storedProgress));
    } else {
      // Mock data for demo
      const mockProgress = {
        completedLessons: Math.floor(Math.random() * 8),
        totalLessons: 10,
        completedProjects: Math.floor(Math.random() * 4),
        totalProjects: 5,
        ecoImpact: Math.floor(Math.random() * 100)
      };
      setUserProgress(mockProgress);
      localStorage.setItem(`userProgress_${user.id}`, JSON.stringify(mockProgress));
    }
  }, [user.id]);

  const pieData = {
    labels: ['Completed', 'Remaining'],
    datasets: [
      {
        data: [userProgress.completedLessons, userProgress.totalLessons - userProgress.completedLessons],
        backgroundColor: ['#4caf50', '#e0e0e0'],
        borderColor: ['#388e3c', '#9e9e9e'],
        borderWidth: 1,
      },
    ],
  };

  const barData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Eco Impact Score',
        data: [
          Math.floor(Math.random() * 100),
          Math.floor(Math.random() * 100),
          Math.floor(Math.random() * 100),
          userProgress.ecoImpact
        ],
        backgroundColor: '#2196f3',
      },
    ],
  };

  const barOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Monthly Eco Impact',
      },
    },
  };

  const recentLessons = [
    { id: 1, title: 'Introduction to Renewable Energy', completed: true },
    { id: 2, title: 'Waste Reduction Strategies', completed: true },
    { id: 3, title: 'Sustainable Food Choices', completed: false },
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Welcome, {user.name}!
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" paragraph>
          Track your progress and continue your sustainable living journey.
        </Typography>

        <Grid container spacing={4}>
          {/* Progress Overview */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" gutterBottom>
                Your Learning Progress
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Lessons Completed</Typography>
                  <Typography variant="body2">
                    {userProgress.completedLessons}/{userProgress.totalLessons}
                  </Typography>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={(userProgress.completedLessons / userProgress.totalLessons) * 100} 
                  sx={{ height: 10, borderRadius: 5 }}
                />
              </Box>
              
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Projects Completed</Typography>
                  <Typography variant="body2">
                    {userProgress.completedProjects}/{userProgress.totalProjects}
                  </Typography>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={(userProgress.completedProjects / userProgress.totalProjects) * 100} 
                  sx={{ height: 10, borderRadius: 5 }}
                />
              </Box>
              
              <Box sx={{ mb: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2">Eco Impact Score</Typography>
                  <Typography variant="body2">{userProgress.ecoImpact}/100</Typography>
                </Box>
                <LinearProgress 
                  variant="determinate" 
                  value={userProgress.ecoImpact} 
                  sx={{ height: 10, borderRadius: 5 }}
                />
              </Box>
            </Paper>
          </Grid>
          
          {/* Charts */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" gutterBottom>
                Progress Visualization
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Box sx={{ height: 200 }}>
                    <Pie data={pieData} />
                  </Box>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Box sx={{ height: 200 }}>
                    <Bar options={barOptions} data={barData} />
                  </Box>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
          
          {/* Recent Lessons */}
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Recent Lessons
              </Typography>
              <Grid container spacing={2}>
                {recentLessons.map((lesson) => (
                  <Grid item xs={12} sm={4} key={lesson.id}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="h6" component="div">
                          {lesson.title}
                        </Typography>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
                          <Typography variant="body2" color={lesson.completed ? "success.main" : "text.secondary"}>
                            {lesson.completed ? "Completed" : "In Progress"}
                          </Typography>
                          <Button 
                            size="small" 
                            component={RouterLink} 
                            to={`/lessons/${lesson.id}`}
                          >
                            {lesson.completed ? "Review" : "Continue"}
                          </Button>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
              <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
                <Button 
                  variant="contained" 
                  color="primary" 
                  component={RouterLink} 
                  to="/lessons"
                >
                  View All Lessons
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default Dashboard;