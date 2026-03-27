const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');

// Load env vars
dotenv.config();

// Connect to DB
connectDB();

const app = express();

// Security HTTP headers
app.use(helmet());

// Enable CORS
app.use(cors());

// Body parser
app.use(express.json());

// Dev logging middleware
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Rate limiting for auth routes
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  message: 'Too many requests from this IP, please try again after 15 minutes'
});

app.get('/', (req, res) => {
  res.json({ 
    message: '🎓 Academia API is running!',
    version: '1.0.0',
    status: 'healthy',
    endpoints: {
      auth: '/api/auth/register | /api/auth/login | /api/auth/me',
      users: '/api/users',
      teachers: '/api/teachers'
    }
  });
});

// Route files
const authRoutes = require('./routes/authRoutes');
const teacherRoutes = require('./routes/teacherRoutes');
const userRoutes = require('./routes/userRoutes');
const { getDashboardStats } = require('./controllers/teacherController');
const { protect } = require('./middleware/authMiddleware');

// Mount routers
app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/users', userRoutes);
app.get('/api/dashboard/stats', protect, getDashboardStats);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Server Error' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, Object.assign(() => {
  console.log(`Server running on port ${PORT}`);
}));
