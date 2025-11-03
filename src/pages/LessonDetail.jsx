import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Typography, Box, Paper, Button, Divider, Stepper, Step, StepLabel, StepContent, Card, CardContent } from '@mui/material';
import { ArrowBack, CheckCircle } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';

const LessonDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [lesson, setLesson] = useState(null);
  const [activeStep, setActiveStep] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    // In a real app, fetch lesson from API
    const mockLesson = {
      id: parseInt(id),
      title: ['Introduction to Renewable Energy', 'Waste Reduction Strategies', 'Sustainable Food Choices', 'Water Conservation Techniques', 'Sustainable Transportation', 'Green Building Principles'][parseInt(id) - 1] || 'Lesson Title',
      description: 'Detailed description of the lesson content and learning objectives.',
      content: [
        {
          title: 'Introduction',
          content: 'This lesson will introduce you to the key concepts and principles of sustainable living. You will learn about the environmental challenges we face and how individual actions can make a difference.'
        },
        {
          title: 'Key Concepts',
          content: 'Sustainability is about meeting the needs of the present without compromising the ability of future generations to meet their own needs. It encompasses environmental protection, social equity, and economic viability.'
        },
        {
          title: 'Practical Applications',
          content: 'In this section, we will explore practical ways to apply sustainable principles in your daily life. From energy conservation to waste reduction, small changes can have a significant impact.'
        },
        {
          title: 'Conclusion',
          content: 'By adopting sustainable practices, you contribute to a healthier planet and a more equitable society. Remember that sustainability is a journey, not a destination.'
        }
      ],
      quiz: [
        {
          question: 'What is the primary goal of sustainable living?',
          options: [
            'Maximizing economic growth',
            'Meeting present needs without compromising future generations',
            'Eliminating all resource consumption',
            'Returning to pre-industrial lifestyles'
          ],
          correctAnswer: 1
        },
        {
          question: 'Which of the following is NOT a pillar of sustainability?',
          options: [
            'Environmental protection',
            'Social equity',
            'Economic viability',
            'Technological advancement'
          ],
          correctAnswer: 3
        }
      ]
    };
    
    setLesson(mockLesson);
    
    // Check if user has completed this lesson
    if (user) {
      const userProgress = JSON.parse(localStorage.getItem(`userProgress_${user.id}`)) || {};
      const completedLessons = userProgress.completedLessons || [];
      if (completedLessons.includes(parseInt(id))) {
        setCompleted(true);
      }
    }
  }, [id, user]);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleComplete = () => {
    setCompleted(true);
    
    // Update user progress in localStorage
    if (user) {
      const userProgress = JSON.parse(localStorage.getItem(`userProgress_${user.id}`)) || {
        completedLessons: 0,
        totalLessons: 10,
        completedProjects: 0,
        totalProjects: 5,
        ecoImpact: 0
      };
      
      if (!userProgress.completedLessons.includes?.(parseInt(id))) {
        if (Array.isArray(userProgress.completedLessons)) {
          userProgress.completedLessons.push(parseInt(id));
        } else {
          userProgress.completedLessons += 1;
        }
        userProgress.ecoImpact += 10;
        localStorage.setItem(`userProgress_${user.id}`, JSON.stringify(userProgress));
      }
    }
  };

  if (!lesson) {
    return (
      <Container maxWidth="md">
        <Box sx={{ my: 4, textAlign: 'center' }}>
          <Typography variant="h5">Loading lesson...</Typography>
        </Box>
      </Container>
    );
  }

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Button 
          startIcon={<ArrowBack />} 
          onClick={() => navigate('/lessons')}
          sx={{ mb: 2 }}
        >
          Back to Lessons
        </Button>
        
        <Typography variant="h4" component="h1" gutterBottom>
          {lesson.title}
        </Typography>
        
        <Typography variant="subtitle1" color="text.secondary" paragraph>
          {lesson.description}
        </Typography>
        
        {completed && (
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <CheckCircle color="success" sx={{ mr: 1 }} />
            <Typography color="success.main">
              You've completed this lesson!
            </Typography>
          </Box>
        )}
        
        <Paper sx={{ p: 3, my: 3 }}>
          <Stepper activeStep={activeStep} orientation="vertical">
            {lesson.content.map((step, index) => (
              <Step key={step.title}>
                <StepLabel>
                  <Typography variant="h6">{step.title}</Typography>
                </StepLabel>
                <StepContent>
                  <Typography paragraph>{step.content}</Typography>
                  <Box sx={{ mb: 2 }}>
                    <div>
                      <Button
                        variant="contained"
                        onClick={index === lesson.content.length - 1 ? handleComplete : handleNext}
                        sx={{ mt: 1, mr: 1 }}
                      >
                        {index === lesson.content.length - 1 ? 'Finish' : 'Continue'}
                      </Button>
                      <Button
                        disabled={index === 0}
                        onClick={handleBack}
                        sx={{ mt: 1, mr: 1 }}
                      >
                        Back
                      </Button>
                    </div>
                  </Box>
                </StepContent>
              </Step>
            ))}
          </Stepper>
          
          {activeStep === lesson.content.length && (
            <Box sx={{ p: 3 }}>
              <Typography gutterBottom>All steps completed - you're finished!</Typography>
              <Button onClick={() => setActiveStep(0)} sx={{ mt: 1, mr: 1 }}>
                Review Lesson
              </Button>
            </Box>
          )}
        </Paper>
        
        {completed && (
          <Box sx={{ mt: 4 }}>
            <Typography variant="h5" gutterBottom>
              Knowledge Check
            </Typography>
            <Divider sx={{ mb: 3 }} />
            
            {lesson.quiz.map((question, qIndex) => (
              <Card key={qIndex} sx={{ mb: 3 }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    {question.question}
                  </Typography>
                  
                  {question.options.map((option, oIndex) => (
                    <Box 
                      key={oIndex} 
                      sx={{ 
                        p: 1, 
                        my: 1, 
                        border: '1px solid',
                        borderColor: oIndex === question.correctAnswer ? 'success.main' : 'divider',
                        borderRadius: 1,
                        bgcolor: oIndex === question.correctAnswer ? 'success.light' : 'transparent',
                        color: oIndex === question.correctAnswer ? 'success.contrastText' : 'text.primary',
                      }}
                    >
                      <Typography>
                        {option}
                        {oIndex === question.correctAnswer && ' ✓'}
                      </Typography>
                    </Box>
                  ))}
                </CardContent>
              </Card>
            ))}
          </Box>
        )}
      </Box>
    </Container>
  );
};

export default LessonDetail;