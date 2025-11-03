import { useState, useEffect } from 'react';
import { Container, Typography, Box, Paper, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Chip, TextField, InputAdornment } from '@mui/material';
import { Edit, Delete, Search, CheckCircle, Cancel } from '@mui/icons-material';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  useEffect(() => {
    // In a real app, fetch users from API
    const mockUsers = [
      {
        id: 1,
        name: 'John Doe',
        email: 'john.doe@example.com',
        role: 'user',
        status: 'active',
        joinDate: '2023-01-15',
        lastActive: '2023-06-10',
        lessonsCompleted: 12
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        role: 'admin',
        status: 'active',
        joinDate: '2023-02-20',
        lastActive: '2023-06-12',
        lessonsCompleted: 15
      },
      {
        id: 3,
        name: 'Robert Johnson',
        email: 'robert.j@example.com',
        role: 'user',
        status: 'inactive',
        joinDate: '2023-03-05',
        lastActive: '2023-05-01',
        lessonsCompleted: 5
      },
      {
        id: 4,
        name: 'Emily Davis',
        email: 'emily.davis@example.com',
        role: 'user',
        status: 'active',
        joinDate: '2023-04-10',
        lastActive: '2023-06-11',
        lessonsCompleted: 8
      },
      {
        id: 5,
        name: 'Michael Wilson',
        email: 'michael.w@example.com',
        role: 'user',
        status: 'active',
        joinDate: '2023-05-15',
        lastActive: '2023-06-09',
        lessonsCompleted: 3
      }
    ];
    
    setUsers(mockUsers);
  }, []);

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleUserStatus = (id) => {
    setUsers(users.map(user => {
      if (user.id === id) {
        return {
          ...user,
          status: user.status === 'active' ? 'inactive' : 'active'
        };
      }
      return user;
    }));
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          User Management
        </Typography>
        
        <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between' }}>
          <TextField
            label="Search Users"
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={handleSearch}
            sx={{ width: '300px' }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
          />
          
          <Box>
            <Button variant="contained" color="primary">
              Export Users
            </Button>
          </Box>
        </Box>
        
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Join Date</TableCell>
                <TableCell>Last Active</TableCell>
                <TableCell>Lessons Completed</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Chip 
                      label={user.role === 'admin' ? 'Admin' : 'User'} 
                      color={user.role === 'admin' ? 'secondary' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Chip 
                      icon={user.status === 'active' ? <CheckCircle fontSize="small" /> : <Cancel fontSize="small" />}
                      label={user.status === 'active' ? 'Active' : 'Inactive'} 
                      color={user.status === 'active' ? 'success' : 'error'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell>{user.joinDate}</TableCell>
                  <TableCell>{user.lastActive}</TableCell>
                  <TableCell>{user.lessonsCompleted}</TableCell>
                  <TableCell align="right">
                    <IconButton 
                      color="primary" 
                      size="small"
                    >
                      <Edit fontSize="small" />
                    </IconButton>
                    <IconButton 
                      color={user.status === 'active' ? 'error' : 'success'} 
                      size="small"
                      onClick={() => toggleUserStatus(user.id)}
                    >
                      {user.status === 'active' ? 
                        <Cancel fontSize="small" /> : 
                        <CheckCircle fontSize="small" />
                      }
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Container>
  );
};

export default UserManagement;