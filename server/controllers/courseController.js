const Course = require('../models/Course');
const User = require('../models/User');

// @desc    Get all courses
// @route   GET /api/courses
// @access  Public
const getCourses = async (req, res) => {
  try {
    const { category, level, search } = req.query;
    let query = {};

    if (category) query.category = category;
    if (level) query.level = level;
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const courses = await Course.find(query)
      .sort({ createdAt: -1 })
      .limit(20);

    res.json(courses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single course
// @route   GET /api/courses/:id
// @access  Public
const getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('lessons');
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json(course);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Enroll in course
// @route   POST /api/courses/:id/enroll
// @access  Private
const enrollCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    // Add to user's enrolled courses
    const user = await User.findById(req.user._id);
    const alreadyEnrolled = user.enrolledCourses.some(ec => ec.course.toString() === course._id.toString());

    if (alreadyEnrolled) {
      return res.status(400).json({ message: 'Already enrolled' });
    }

    user.enrolledCourses.push({ course: course._id });
    await user.save();

    // Add to course enrolled users
    course.enrolledUsers.push(req.user._id);
    await course.save();

    res.status(200).json({ message: 'Enrolled successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update course progress
// @route   PUT /api/courses/:id/progress
// @access  Private
const updateProgress = async (req, res) => {
  try {
    const { progress } = req.body;
    const courseId = req.params.id;

    const user = await User.findById(req.user._id);
    const enrolledIndex = user.enrolledCourses.findIndex(ec => ec.course.toString() === courseId);

    if (enrolledIndex === -1) {
      return res.status(400).json({ message: 'Not enrolled in this course' });
    }

    user.enrolledCourses[enrolledIndex].progress = progress;
    await user.save();

    res.json({ progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCourses,
  getCourse,
  enrollCourse,
  updateProgress
};

