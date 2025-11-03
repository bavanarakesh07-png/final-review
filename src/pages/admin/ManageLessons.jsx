import { useState, useEffect } from 'react';
import { Container, Typography, Box, Paper, Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, TextField, FormControl, InputLabel, Select, MenuItem } from '@mui/material';
import { Edit, Delete, Add } from '@mui/icons-material';

const ManageLessons = () => {
  const [lessons, setLessons] = useState([]);
  const [openDialog, setOpenDialog] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [currentLesson, setCurrentLesson] = useState({
    id: '',
    title: '',
    category: '',
    difficulty: 'beginner',
    duration: ''
  });

  useEffect(() => {
    // In a real app, fetch lessons from API
    const mockLessons = [
      {
        id: 1,
        title: 'Introduction to Renewable Energy',
        category: 'energy',
        difficulty: 'beginner',
        duration: '30 min',
        published: true
      },
      {
        id: 2,
        title: 'Waste Reduction Strategies',
        category: 'waste',
        difficulty: 'beginner',
        duration: '45 min',
        published: true
      },
      {
        id: 3,
        title: 'Sustainable Food Choices',
        category: 'food',
        difficulty: 'intermediate',
        duration: '60 min',
        published: true
      },
      {
        id: 4,
        title: 'Water Conservation Techniques',
        category: 'water',
        difficulty: 'beginner',
        duration: '40 min',
        published: true
      },
      {
        id: 5,
        title: 'Sustainable Transportation',
        category: 'transport',
        difficulty: 'intermediate',
        duration: '50 min',
        published: false
      },
      {
        id: 6,
        title: 'Green Building Principles',
        category: 'housing',
        difficulty: 'advanced',
        duration: '75 min',
        published: false
      }
    ];
    
    setLessons(mockLessons);
  }, []);

  const handleOpenDialog = (id = null) => {
    setDeleteId(id);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setDeleteId(null);
  };

  const handleDelete = () => {
    // In a real app, send delete request to API
    setLessons(lessons.filter(lesson => lesson.id !== deleteId));
    handleCloseDialog();
  };

  const handleEditOpen = (lesson) => {
    setCurrentLesson(lesson);
    setEditMode(true);
  };

  const handleAddOpen = () => {
    setCurrentLesson({
      id: Date.now(),
      title: '',
      category: '',
      difficulty: 'beginner',
      duration: '',
      published: false
    });
    setEditMode(true);
  };

  const handleEditClose = () => {
    setEditMode(false);
    setCurrentLesson({
      id: '',
      title: '',
      category: '',
      difficulty: 'beginner',
      duration: ''
    });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCurrentLesson({
      ...currentLesson,
      [name]: value
    });
  };

  const handleSaveLesson = () => {
    // In a real app, send update/create request to API
    if (lessons.some(lesson => lesson.id === currentLesson.id)) {
      // Update existing lesson
      setLessons(lessons.map(lesson => 
        lesson.id === currentLesson.id ? currentLesson : lesson
      ));
    } else {
      // Add new lesson
      setLessons([...lessons, currentLesson]);
    }
    handleEditClose();
  };

  const categories = [
    { value: 'energy', label: 'Energy' },
    { value: 'waste', label: 'Waste Management' },
    { value: 'food', label: 'Food' },
    { value: 'water', label: 'Water' },
    { value: 'transport', label: 'Transportation' },
    { value: 'housing', label: 'Housing' }
  ];

  const difficulties = [
    { value: 'beginner', label: 'Beginner' },
    { value: 'intermediate', label: 'Intermediate' },
    { value: 'advanced', label: 'Advanced' }
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1">
            Manage Lessons
          </Typography>
          <Button 
            variant="contained" 
            color="primary" 
            startIcon={<Add />}
            onClick={handleAddOpen}
          >
            Add Lesson
          </Button>
        </Box>

        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Title</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Difficulty</TableCell>
                <TableCell>Duration</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {lessons.map((lesson) => (
                <TableRow key={lesson.id}>
                  <TableCell>{lesson.id}</TableCell>
                  <TableCell>{lesson.title}</TableCell>
                  <TableCell>{lesson.category}</TableCell>
                  <TableCell>{lesson.difficulty}</TableCell>
                  <TableCell>{lesson.duration}</TableCell>
                  <TableCell>
                    <Box 
                      sx={{ 
                        bgcolor: lesson.published ? 'success.main' : 'warning.main',
                        color: 'white',
                        py: 0.5,
                        px: 1,
                        borderRadius: 1,
                        display: 'inline-block'
                      }}
                    >
                      {lesson.published ? 'Published' : 'Draft'}
                    </Box>
                  </TableCell>
                  <TableCell align="right">
                    <IconButton 
                      color="primary" 
                      onClick={() => handleEditOpen(lesson)}
                    >
                      <Edit />
                    </IconButton>
                    <IconButton 
                      color="error" 
                      onClick={() => handleOpenDialog(lesson.id)}
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={openDialog}
        onClose={handleCloseDialog}
      >
        <DialogTitle>Confirm Deletion</DialogTitle>
        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this lesson? This action cannot be undone.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleDelete} color="error">Delete</Button>
        </DialogActions>
      </Dialog>

      {/* Edit/Add Lesson Dialog */}
      <Dialog
        open={editMode}
        onClose={handleEditClose}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>
          {currentLesson.id && lessons.some(lesson => lesson.id === currentLesson.id) 
            ? 'Edit Lesson' 
            : 'Add New Lesson'
          }
        </DialogTitle>
        <DialogContent>
          <Box component="form" sx={{ mt: 2 }}>
            <TextField
              margin="normal"
              required
              fullWidth
              id="title"
              label="Lesson Title"
              name="title"
              value={currentLesson.title}
              onChange={handleInputChange}
            />
            
            <FormControl fullWidth margin="normal">
              <InputLabel id="category-label">Category</InputLabel>
              <Select
                labelId="category-label"
                id="category"
                name="category"
                value={currentLesson.category}
                label="Category"
                onChange={handleInputChange}
              >
                {categories.map((category) => (
                  <MenuItem key={category.value} value={category.value}>
                    {category.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            
            <FormControl fullWidth margin="normal">
              <InputLabel id="difficulty-label">Difficulty</InputLabel>
              <Select
                labelId="difficulty-label"
                id="difficulty"
                name="difficulty"
                value={currentLesson.difficulty}
                label="Difficulty"
                onChange={handleInputChange}
              >
                {difficulties.map((difficulty) => (
                  <MenuItem key={difficulty.value} value={difficulty.value}>
                    {difficulty.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            
            <TextField
              margin="normal"
              required
              fullWidth
              id="duration"
              label="Duration (e.g., 30 min)"
              name="duration"
              value={currentLesson.duration}
              onChange={handleInputChange}
            />
            
            <FormControl fullWidth margin="normal">
              <InputLabel id="published-label">Status</InputLabel>
              <Select
                labelId="published-label"
                id="published"
                name="published"
                value={currentLesson.published}
                label="Status"
                onChange={handleInputChange}
              >
                <MenuItem value={true}>Published</MenuItem>
                <MenuItem value={false}>Draft</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEditClose}>Cancel</Button>
          <Button onClick={handleSaveLesson} color="primary">Save</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ManageLessons;