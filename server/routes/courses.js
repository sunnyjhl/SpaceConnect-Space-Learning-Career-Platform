const express = require('express');
const courseController = require('../controllers/courseController');
const auth = require('../middleware/auth');
const router = express.Router();

// Public
router.get('/', courseController.getCourses);
router.get('/:id', courseController.getCourse);

// Protected
router.post('/:id/enroll', auth, courseController.enrollCourse);
router.put('/:id/progress', auth, courseController.updateProgress);

module.exports = router;

