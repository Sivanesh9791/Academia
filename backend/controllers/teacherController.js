const Teacher = require('../models/Teacher');
const AuthUser = require('../models/AuthUser');

// @desc    Get all users (paginated)
// @route   GET /api/users
// @access  Private
const getUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || '';

    const query = {
      $or: [
        { first_name: { $regex: search, $options: 'i' } },
        { last_name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ]
    };

    const users = await AuthUser.find(query)
      .select('-password')
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ created_at: -1 });

    const total = await AuthUser.countDocuments(query);

    res.json({
      success: true,
      data: users,
      page,
      pages: Math.ceil(total / limit),
      total
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get all teachers (paginated)
// @route   GET /api/teachers
// @access  Private
const getTeachers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const gender = req.query.gender || '';

    let query = {};
    if (gender) {
      query.gender = gender;
    }

    const teachers = await Teacher.find(query)
      .populate('user_id', '-password')
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ created_at: -1 });

    const total = await Teacher.countDocuments(query);

    // Flatten logic for frontend
    const flattenedResponse = teachers.map(t => ({
      ...t.toJSON(),
      user: t.user_id
    }));
    flattenedResponse.forEach(t => delete t.user_id);

    res.json({
      success: true,
      data: flattenedResponse,
      page,
      pages: Math.ceil(total / limit),
      total
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Create new teacher (linked to existing user)
// @route   POST /api/teachers
// @access  Private
const createTeacher = async (req, res) => {
  try {
    // If we need to create a new AuthUser first, this behaves similar to register, 
    // but the prompt says POST /api/teachers -> Create new teacher linking existing user or new.
    // Let's assume user_id is passed if linking, or we just rely on AuthUser creation first.
    // The prompt says "Create a new teacher (linked to existing user)".
    const { user_id, university_name, gender, year_joined, subject_specialization, experience_years } = req.body;
    
    const userExists = await AuthUser.findById(user_id);
    if (!userExists) {
        return res.status(404).json({ success: false, message: 'User not found' });
    }

    const teacherExists = await Teacher.findOne({ user_id });
    if (teacherExists) {
        return res.status(400).json({ success: false, message: 'Teacher profile already exists for this user' });
    }

    const teacher = await Teacher.create({
      user_id,
      university_name,
      gender,
      year_joined,
      subject_specialization,
      experience_years
    });

    res.status(201).json({ success: true, data: teacher });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Update teacher record
// @route   PUT /api/teachers/:id
// @access  Private
const updateTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);

    if (!teacher) {
      return res.status(404).json({ success: false, message: 'Teacher not found' });
    }

    const updatedTeacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('user_id', '-password');

    const response = {
        ...updatedTeacher.toJSON(),
        user: updatedTeacher.user_id
    };
    delete response.user_id;

    res.json({ success: true, data: response });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Delete teacher and linked auth_user
// @route   DELETE /api/teachers/:id
// @access  Private
const deleteTeacher = async (req, res) => {
  try {
    const teacher = await Teacher.findById(req.params.id);

    if (!teacher) {
      return res.status(404).json({ success: false, message: 'Teacher not found' });
    }

    const userId = teacher.user_id;
    await Teacher.findByIdAndDelete(req.params.id);
    await AuthUser.findByIdAndDelete(userId);

    res.json({ success: true, message: 'Teacher and linked user deleted' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
};

// @desc    Get dashboard stats
// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardStats = async (req, res) => {
    try {
        const totalUsers = await AuthUser.countDocuments();
        const totalTeachers = await Teacher.countDocuments();
        const latestTeacher = await Teacher.findOne().sort({ year_joined: -1 }).limit(1);
        
        const newestJoinYear = latestTeacher ? latestTeacher.year_joined : 'N/A';

        const recentTeachersRaw = await Teacher.find()
            .populate('user_id', '-password')
            .sort({ created_at: -1 })
            .limit(5);

        const recentTeachers = recentTeachersRaw.map(t => {
            const tr = t.toJSON();
            tr.user = tr.user_id;
            delete tr.user_id;
            return tr;
        });

        res.json({
            success: true,
            data: {
                totalUsers,
                totalTeachers,
                newestJoinYear,
                recentTeachers
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ success: false, message: 'Server Error' });
    }
};

module.exports = {
  getUsers,
  getTeachers,
  createTeacher,
  updateTeacher,
  deleteTeacher,
  getDashboardStats
};
