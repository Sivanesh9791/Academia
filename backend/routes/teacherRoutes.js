const express = require('express');
const router = express.Router();
const {
  getTeachers,
  createTeacher,
  updateTeacher,
  deleteTeacher
} = require('../controllers/teacherController');
const { protect } = require('../middleware/authMiddleware');
const { body } = require('express-validator');

const validateTeacher = [
  body('university_name').not().isEmpty().withMessage('University name is required'),
  body('gender').isIn(['Male', 'Female', 'Other']).withMessage('Gender is invalid'),
  body('year_joined').not().isEmpty().withMessage('Year joined is required'),
  body('subject_specialization').not().isEmpty().withMessage('Subject specialization is required'),
  body('experience_years').isNumeric().withMessage('Experience years must be a number'),
];

const runValidation = (req, res, next) => {
    const { validationResult } = require('express-validator');
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, message: errors.array()[0].msg });
    }
    next();
};

router.route('/')
  .get(protect, getTeachers)
  .post(protect, validateTeacher, runValidation, createTeacher);

router.route('/:id')
  .put(protect, updateTeacher)
  .delete(protect, deleteTeacher);

module.exports = router;
