export const mockUsers = [
  {
    _id: '1',
    name: 'John Space',
    email: 'john@space.com',
    profilePic: 'https://ui-avatars.com/api/?name=John+Space&background=6366f1&color=fff&bold=true&size=128'
  }
]

export const mockCourses = [
  {
    _id: 'course1',
    title: 'Introduction to Astronomy',
    description: 'Learn the basics of astronomy and celestial navigation',
    image: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500&auto=format',
    instructor: 'Dr. Starry Night',
    level: 'Beginner',
    category: 'Astronomy',
    duration: 5,
    lessons: [
      { title: 'The Night Sky', duration: 30 },
      { title: 'Constellations', duration: 45 },
      { title: 'Telescopes', duration: 60 }
    ]
  },
  {
    _id: 'course2',
    title: 'Rocket Science Fundamentals',
    description: 'Understand the physics and engineering of rockets',
    image: 'https://images.unsplash.com/photo-1570435790040-b1d0f5e3f4b2?w=500&auto=format',
    instructor: 'Rocket Engineer',
    level: 'Intermediate',
    category: 'Rocketry',
    duration: 12,
    lessons: [
      { title: 'Newton\\'s Laws', duration: 40 },
      { title: 'Propulsion', duration: 55 }
    ]
  }
]

export const mockPosts = [
  {
    _id: 'post1',
    content: 'What\\'s everyone\\'s favorite space mission? Mine is Apollo 11! 🚀',
    author: mockUsers[0],
    likes: [],
    comments: [
      {
        text: 'Voyager 1 for me - still sending data!',
        author: mockUsers[0],
        createdAt: new Date(Date.now() - 3600000)
      }
    ],
    createdAt: new Date()
  }
]

export const mockJobs = [
  {
    _id: 'job1',
    title: 'Junior Aerospace Engineer',
    company: 'SpaceX',
    location: 'Hawthorne, CA',
    type: 'Full-time',
    salary: '$90K - $120K',
    description: 'Work on next-generation rockets and spacecraft. Experience with CAD required.',
    requirements: [\"Bachelor's in Aerospace Engineering\", 'Solidworks experience', 'US Citizen'],
    category: 'Engineering',
    url: 'https://spacex.com/careers'
  },
  {
    _id: 'job2',
    title: 'Data Scientist Intern - Satellite Imagery',
    company: 'Planet Labs',
    location: 'Remote',
    type: 'Internship',
    salary: 'Stipend',
    description: 'Analyze Earth observation data from satellites',
    category: 'Science',
    url: 'https://planet.com/careers'
  }
]

