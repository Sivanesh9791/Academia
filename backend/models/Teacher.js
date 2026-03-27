const mongoose = require('mongoose');

const teacherSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'AuthUser',
    unique: true
  },
  university_name: {
    type: String,
    required: true,
  },
  gender: {
    type: String,
    required: true,
    enum: ['Male', 'Female', 'Other']
  },
  year_joined: {
    type: String,
    required: true,
  },
  subject_specialization: {
    type: String,
    required: true,
  },
  experience_years: {
    type: Number,
    required: true,
  },
  profile_picture: {
    type: String,
  }
}, {
  timestamps: { createdAt: 'created_at', updatedAt: 'updated_at' }
});

// Rename _id to id when emitting to JSON
teacherSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  }
});

const Teacher = mongoose.model('Teacher', teacherSchema);

module.exports = Teacher;
