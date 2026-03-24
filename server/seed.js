const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Course = require('./models/Course');
const Post = require('./models/Post');
const Job = require('./models/Job');

dotenv.config();

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    // Clear data
    await User.deleteMany();
    await Course.deleteMany();
    await Post.deleteMany();
    await Job.deleteMany();

    console.log('Data cleared');

    // Create admin user
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@spaceconnect.com',
      password: '123456',
      role: 'admin'
    });

    // Sample courses
    const courses = await Course.insertMany([
      {
        title: 'Introduction to Astronomy',
        description: 'Learn the basics of astronomy and stargazing',
        level: 'Beginner',
        category: 'Astronomy',
        duration: 5,
        lessons: [
          { title: 'The Night Sky', duration: 30 },
          { title: 'Planets', duration: 45 }
        ]
      },
      {
        title: 'Rocket Science 101',
        description: 'Fundamentals of rocketry and propulsion systems',
        level: 'Intermediate',
        category: 'Rocketry',
        duration: 12,
        lessons: [{ title: 'Rocket Basics', duration: 60 }]
      }
    ]);

    // Sample posts
    const posts = await Post.insertMany([
      {
        content: 'What\\'s your favorite space mission?',
        author: admin._id,
        category: 'Discussions'
      }
    ]);

    // Sample jobs
    const jobs = await Job.insertMany([
      {
        title: 'Junior Aerospace Engineer',
        company: 'SpaceX',
        location: 'Hawthorne, CA',
        type: 'Full-time',
        salary: '$80k - $110k',
        category: 'Engineering',
        description: 'Join the revolution in space travel!',
        requirements: ['Bachelor\\'s in Aerospace', 'CAD experience']
      },
      {
        title: 'Space Data Analyst Intern',
        company: 'NASA',
        location: 'Remote',
        type: 'Internship',
        category: 'Science',
        description: 'Analyze satellite data this summer'
      }
    ]);

    console.log('Sample data imported successfully!');
    console.log('Admin: admin@spaceconnect.com / 123456');
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

if (process.argv[2] === '-i') {
  importData();
} else {
  console.log('npm run seed');
}

