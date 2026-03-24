const express = require('express');
const { body } = require('express-validator');
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/register', [
  body('name').notEmpty().trim().escape(),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 6 })
], authController.registerUser);

router.post('/login', [
  body('email').isEmail(),
  body('password').notEmpty()
], authController.loginUser);

router.route('/profile')
  .get(auth, authController.getProfile)
  .put(auth, authController.updateProfile);

module.exports = router;

