const Post = require('../models/Post');
const User = require('../models/User');

// @desc    Get all posts
// @route   GET /api/posts
// @access  Public
const getPosts = async (req, res) => {
  try {
    const { category, limit = 10 } = req.query;
    const query = category ? { category } : {};
    
    const posts = await Post.find(query)
      .populate('author', 'name profilePic')
      .populate('likes', 'name profilePic')
      .populate('comments.author', 'name profilePic')
      .sort({ createdAt: -1 })
      .limit(Number(limit));

    res.json(posts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create post
// @route   POST /api/posts
// @access  Private
const createPost = async (req, res) => {
  try {
    const post = await Post.create({
      content: req.body.content,
      author: req.user._id,
      category: req.body.category || 'Discussions'
    });

    const populatedPost = await Post.findById(post._id)
      .populate('author', 'name profilePic');

    res.status(201).json(populatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Like/unlike post
// @route   PUT /api/posts/:id/like
// @access  Private
const toggleLike = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    const alreadyLiked = post.likes.some(like => like.toString() === req.user._id.toString());
    
    if (alreadyLiked) {
      post.likes = post.likes.filter(like => like.toString() !== req.user._id.toString());
    } else {
      post.likes.push(req.user._id);
    }
    
    await post.save();
    
    const updatedPost = await Post.findById(req.params.id)
      .populate('likes', 'name profilePic');
    
    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add comment
// @route   POST /api/posts/:id/comment
// @access  Private
const addComment = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    
    post.comments.push({
      text: req.body.text,
      author: req.user._id
    });
    
    await post.save();
    
    const updatedPost = await Post.findById(req.params.id)
      .populate('comments.author', 'name profilePic');
    
    res.json(updatedPost);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPosts,
  createPost,
  toggleLike,
  addComment
};

