const express = require('express');
const router = express.Router();
const { registerUser, loginUser, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');
const { body } = require('express-validator');

// Validation middlewares
const validateRegister = [
  body('email').isEmail().withMessage('Please include a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Please enter a password with 6 or more characters'),
  body('first_name').not().isEmpty().withMessage('First name is required'),
  body('last_name').not().isEmpty().withMessage('Last name is required'),
  body('phone_number').not().isEmpty().withMessage('Phone number is required'),
  body('university_name').not().isEmpty().withMessage('University name is required'),
  body('gender').isIn(['Male', 'Female', 'Other']).withMessage('Gender is invalid'),
  body('year_joined').not().isEmpty().withMessage('Year joined is required'),
  body('subject_specialization').not().isEmpty().withMessage('Subject specialization is required'),
  body('experience_years').isNumeric().withMessage('Experience years must be a number'),
];

const validateLogin = [
    body('email').isEmail().withMessage('Please include a valid email'),
    body('password').exists().withMessage('Password is required')
];

// Helper to send validation errors
const runValidation = (req, res, next) => {
    const { validationResult } = require('express-validator');
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, message: errors.array()[0].msg, errors: errors.array() });
    }
    next();
};

router.post('/register', validateRegister, runValidation, registerUser);
router.post('/login', validateLogin, runValidation, loginUser);
router.get('/me', protect, getMe);

module.exports = router;
