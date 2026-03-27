const AuthUser = require('../models/AuthUser');
const Teacher = require('../models/Teacher');
const generateToken = require('../utils/generateToken');
const mongoose = require('mongoose');

// @desc    Register a new user & teacher
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  const {
    email, first_name, last_name, password, phone_number,
    university_name, gender, year_joined, subject_specialization, experience_years
  } = req.body;

  try {
    const userExists = await AuthUser.findOne({ email });

    if (userExists) {
      return res.status(400).json({ success: false, message: 'User already exists' });
    }

    const user = await AuthUser.create({
      email,
      first_name,
      last_name,
      password,
      phone_number
    });

    if (user) {
      const teacher = await Teacher.create({
        user_id: user._id,
        university_name,
        gender,
        year_joined,
        subject_specialization,
        experience_years
      });

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        token: generateToken(user._id),
        user: { ...user.toJSON(), teacher: teacher.toJSON() }
      });
    } else {
      res.status(400).json({ success: false, message: 'Invalid user data' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await AuthUser.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      if (!user.is_active) {
        return res.status(401).json({ success: false, message: 'User account is deactivated' });
      }

      const teacher = await Teacher.findOne({ user_id: user._id });

      res.json({
        success: true,
        token: generateToken(user._id),
        user: { ...user.toJSON(), teacher: teacher ? teacher.toJSON() : null }
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get user profile (me)
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
  try {
    const user = req.user;
    const teacher = await Teacher.findOne({ user_id: user._id });

    res.json({
      success: true,
      data: { ...user.toJSON(), teacher: teacher ? teacher.toJSON() : null }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
};
