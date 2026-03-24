const mongoose = require('mongoose');

const jobSchema = mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  company: {
    type: String,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['Internship', 'Full-time', 'Part-time', 'Remote']
  },
  salary: String,
  description: {
    type: String,
    required: true
  },
  requirements: [String],
  category: {
    type: String,
    enum: ['Engineering', 'Science', 'Business', 'Operations']
  },
  url: String, // Apply link
  postedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);

