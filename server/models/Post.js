const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
  content: {
    type: String,
    required: true,
    maxlength: 1000
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  comments: [{
    text: String,
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    createdAt: { type: Date, default: Date.now }
  }],
  category: {
    type: String,
    enum: ['Questions', 'Discussions', 'News', 'Career']
  }
}, { timestamps: true });

module.exports = mongoose.model('Post', postSchema);

