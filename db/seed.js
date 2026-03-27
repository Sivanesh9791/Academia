const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const AuthUser = require('../backend/models/AuthUser');
const Teacher = require('../backend/models/Teacher');
const connectDB = require('../backend/config/db');

dotenv.config({ path: '../backend/.env' });

connectDB();

const importData = async () => {
  try {
    await AuthUser.deleteMany();
    await Teacher.deleteMany();

    const users = [];
    const salt = await bcrypt.genSalt(10);
    const password = await bcrypt.hash('password123', salt);

    for (let i = 1; i <= 10; i++) {
        const u = {
            email: `teacher${i}@example.com`,
            first_name: `FirstName${i}`,
            last_name: `LastName${i}`,
            password: password, // directly assign hashed to avoid hooks if using insertMany, wait, insertMany bypasses pre('save') hooks. 
                               // So we pre-hash. But wait, schema has pre('save').
                               // We'll create using create() or bypass. Wait, insertMany is fine if we pre-hash.
            phone_number: `123456789${i}`,
            is_active: true
        };
        users.push(u);
    }

    // Since we want to use the pre save hook properly or insertMany, let's use create inside a loop
    const createdUsers = [];
    for (const u of users) {
        // use plain password so the pre-save hook handles it
        u.password = 'password123';
        const createdUser = await AuthUser.create(u);
        createdUsers.push(createdUser);
    }

    const teachers = [];
    for (let i = 0; i < 10; i++) {
        teachers.push({
            user_id: createdUsers[i]._id,
            university_name: `University ${i + 1}`,
            gender: i % 2 === 0 ? 'Male' : 'Female',
            year_joined: `20${10 + i}`,
            subject_specialization: `Subject ${i + 1}`,
            experience_years: i + 2
        });
    }

    await Teacher.insertMany(teachers);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
