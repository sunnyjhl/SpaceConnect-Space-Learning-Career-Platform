const express = require('express');
const postController = require('../controllers/postController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', postController.getPosts);
router.post('/', auth, postController.createPost);
router.put('/:id/like', auth, postController.toggleLike);
router.post('/:id/comment', auth, postController.addComment);

module.exports = router;

