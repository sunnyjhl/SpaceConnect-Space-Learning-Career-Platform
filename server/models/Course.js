const mongoose = require('mongoose');

const courseSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  description: {
    type: String,
    required: true,
    maxlength: 500
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=500'
  },
  instructor: {
    type: String,
    default: 'SpaceConnect Team'
  },
  lessons: [{
    title: String,
    duration: Number, // minutes
    videoUrl: String,
    completed: { type: Boolean, default: false }
  }],
  level: {
    type: String,
    enum: ['Beginner', 'Intermediate', 'Advanced']
  },
  category: {
    type: String,
    enum: ['Astronomy', 'Rocketry', 'Astrophysics', 'Space Careers']
  },
  enrolledUsers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  duration: {
    type: Number, // total hours
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('Course', courseSchema);

