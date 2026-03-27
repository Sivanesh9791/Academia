const express = require('express');
const router = express.Router();
const { getUsers } = require('../controllers/teacherController'); // getUsers is placed here
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getUsers);

module.exports = router;
