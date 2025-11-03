import axios from 'axios';

// Create axios instance with default config
const api = axios.create({
  baseURL: 'https://api.example.com', // Replace with actual API URL in production
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// For demo purposes, we'll use mock data
const mockData = {
  lessons: [
    {
      id: 1,
      title: 'Introduction to Renewable Energy',
      category: 'energy',
      difficulty: 'beginner',
      duration: '30 min',
      description: 'Learn the basics of renewable energy sources and their importance.',
      content: 'Renewable energy comes from sources that naturally replenish...',
      image: 'https://source.unsplash.com/random/300x200/?solar',
      steps: [
        'Understanding energy sources',
        'Types of renewable energy',
        'Benefits of renewable energy',
        'Implementation challenges'
      ],
      quiz: [
        {
          question: 'Which of the following is NOT a renewable energy source?',
          options: ['Solar', 'Wind', 'Natural Gas', 'Hydro'],
          answer: 2
        }
      ]
    },
    {
      id: 2,
      title: 'Waste Reduction Strategies',
      category: 'waste',
      difficulty: 'beginner',
      duration: '45 min',
      description: 'Discover practical ways to reduce waste in your daily life.',
      content: 'Waste reduction is a key component of sustainable living...',
      image: 'https://source.unsplash.com/random/300x200/?recycle',
      steps: [
        'Understanding waste hierarchy',
        'Reduce, Reuse, Recycle principles',
        'Composting basics',
        'Zero waste lifestyle'
      ],
      quiz: [
        {
          question: 'What is the most preferred option in the waste hierarchy?',
          options: ['Recycling', 'Prevention', 'Reuse', 'Energy recovery'],
          answer: 1
        }
      ]
    },
    {
      id: 3,
      title: 'Sustainable Food Choices',
      category: 'food',
      difficulty: 'intermediate',
      duration: '60 min',
      description: 'Learn how your food choices impact the environment.',
      content: 'The food we eat has a significant environmental footprint...',
      image: 'https://source.unsplash.com/random/300x200/?organic-food',
      steps: [
        'Understanding food miles',
        'Seasonal and local eating',
        'Plant-based diet benefits',
        'Reducing food waste'
      ],
      quiz: [
        {
          question: 'Which of these typically has the highest carbon footprint?',
          options: ['Locally grown vegetables', 'Imported beef', 'Local chicken', 'Plant-based proteins'],
          answer: 1
        }
      ]
    },
    {
      id: 4,
      title: 'Water Conservation Techniques',
      category: 'water',
      difficulty: 'beginner',
      duration: '40 min',
      description: 'Simple ways to reduce water usage at home and work.',
      content: 'Water is a precious resource that requires conservation...',
      image: 'https://source.unsplash.com/random/300x200/?water',
      steps: [
        'Understanding water scarcity',
        'Household water-saving techniques',
        'Rainwater harvesting',
        'Greywater systems'
      ],
      quiz: [
        {
          question: 'Which activity typically uses the most water in a household?',
          options: ['Showering', 'Toilet flushing', 'Dishwashing', 'Laundry'],
          answer: 0
        }
      ]
    }
  ],
  sustainabilityTips: [
    {
      id: 1,
      title: 'Use reusable bags',
      category: 'waste',
      description: 'Bring your own bags when shopping to reduce plastic waste.'
    },
    {
      id: 2,
      title: 'Install LED bulbs',
      category: 'energy',
      description: 'LED bulbs use up to 80% less energy than traditional bulbs.'
    },
    {
      id: 3,
      title: 'Take shorter showers',
      category: 'water',
      description: 'Reducing shower time by just 2 minutes can save up to 10 gallons of water.'
    },
    {
      id: 4,
      title: 'Eat less meat',
      category: 'food',
      description: 'Reducing meat consumption can significantly lower your carbon footprint.'
    },
    {
      id: 5,
      title: 'Use public transportation',
      category: 'transport',
      description: 'Public transit reduces emissions and traffic congestion.'
    }
  ]
};

// API service functions
const apiService = {
  // Get all lessons
  getLessons: async () => {
    try {
      // In a real app: return await api.get('/lessons');
      return { data: mockData.lessons };
    } catch (error) {
      console.error('Error fetching lessons:', error);
      throw error;
    }
  },

  // Get lesson by ID
  getLesson: async (id) => {
    try {
      // In a real app: return await api.get(`/lessons/${id}`);
      const lesson = mockData.lessons.find(lesson => lesson.id === parseInt(id));
      return { data: lesson };
    } catch (error) {
      console.error(`Error fetching lesson ${id}:`, error);
      throw error;
    }
  },

  // Get sustainability tips
  getTips: async () => {
    try {
      // In a real app: return await api.get('/tips');
      return { data: mockData.sustainabilityTips };
    } catch (error) {
      console.error('Error fetching sustainability tips:', error);
      throw error;
    }
  },

  // For admin: Create a new lesson
  createLesson: async (lessonData) => {
    try {
      // In a real app: return await api.post('/lessons', lessonData);
      return { data: { ...lessonData, id: Date.now() } };
    } catch (error) {
      console.error('Error creating lesson:', error);
      throw error;
    }
  },

  // For admin: Update a lesson
  updateLesson: async (id, lessonData) => {
    try {
      // In a real app: return await api.put(`/lessons/${id}`, lessonData);
      return { data: { ...lessonData, id } };
    } catch (error) {
      console.error(`Error updating lesson ${id}:`, error);
      throw error;
    }
  },

  // For admin: Delete a lesson
  deleteLesson: async (id) => {
    try {
      // In a real app: return await api.delete(`/lessons/${id}`);
      return { data: { success: true } };
    } catch (error) {
      console.error(`Error deleting lesson ${id}:`, error);
      throw error;
    }
  }
};

export default apiService;