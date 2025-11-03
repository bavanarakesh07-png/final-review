import { useState, useEffect } from 'react';
import { Container, Typography, Grid, Paper, Box, Card, CardContent } from '@mui/material';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';
import { Pie, Bar } from 'react-chartjs-2';
import { useAuth } from '../../context/AuthContext';

// Register ChartJS components
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: 0,
    activeLessons: 0,
    completedLessons: 0,
    userEngagement: 0
  });

  useEffect(() => {
    // In a real app, fetch stats from API
    // Mock data for demo
    setStats({
      totalUsers: 124,
      activeLessons: 15,
      completedLessons: 876,
      userEngagement: 78
    });
  }, []);

  const pieData = {
    labels: ['Active', 'Completed'],
    datasets: [
      {
        data: [stats.activeLessons, stats.completedLessons],
        backgroundColor: ['#2196f3', '#4caf50'],
        borderColor: ['#1769aa', '#357a38'],
        borderWidth: 1,
      },
    ],
  };

  const barData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'User Engagement',
        data: [65, 72, 78, 82],
        backgroundColor: '#4caf50',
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
        text: 'Monthly User Engagement',
      },
    },
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Admin Dashboard
        </Typography>
        <Typography variant="subtitle1" color="text.secondary" paragraph>
          Welcome, {user?.name}. Monitor platform activity and manage content.
        </Typography>

        <Grid container spacing={4}>
          {/* Stats Overview */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" gutterBottom>
                Platform Statistics
              </Typography>
              
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Card>
                    <CardContent>
                      <Typography color="text.secondary" gutterBottom>
                        Total Users
                      </Typography>
                      <Typography variant="h4">
                        {stats.totalUsers}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                
                <Grid item xs={6}>
                  <Card>
                    <CardContent>
                      <Typography color="text.secondary" gutterBottom>
                        Active Lessons
                      </Typography>
                      <Typography variant="h4">
                        {stats.activeLessons}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                
                <Grid item xs={6}>
                  <Card>
                    <CardContent>
                      <Typography color="text.secondary" gutterBottom>
                        Completed Lessons
                      </Typography>
                      <Typography variant="h4">
                        {stats.completedLessons}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
                
                <Grid item xs={6}>
                  <Card>
                    <CardContent>
                      <Typography color="text.secondary" gutterBottom>
                        User Engagement
                      </Typography>
                      <Typography variant="h4">
                        {stats.userEngagement}%
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              </Grid>
            </Paper>
          </Grid>
          
          {/* Charts */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" gutterBottom>
                Analytics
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
          
          {/* Recent Activity */}
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Recent Activity
              </Typography>
              <Grid container spacing={2}>
                {[1, 2, 3].map((item) => (
                  <Grid item xs={12} key={item}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="body2" color="text.secondary">
                          {new Date(Date.now() - item * 86400000).toLocaleDateString()}
                        </Typography>
                        <Typography variant="body1">
                          {item === 1 ? 'New lesson "Advanced Composting Techniques" published' :
                           item === 2 ? '15 new users registered' :
                           'User engagement increased by 12%'}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
};

export default AdminDashboard;