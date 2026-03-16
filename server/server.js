require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Import Routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const analysisRoutes = require('./routes/analysisRoutes');
const recommendationRoutes = require('./routes/recommendationRoutes');
const assessmentRoutes = require('./routes/assessmentRoutes');

const app = express();

// ── CORS ─────────────────────────────────────────────────────────────────────
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.options('*', cors()); // pre-flight for all routes

// ── Body Parser ────────────────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Connect MongoDB (non-blocking — server still starts) ───────────────────────
let dbConnected = false;
connectDB()
  .then(() => { dbConnected = true; })
  .catch((err) => {
    console.error('⚠️  MongoDB failed:', err.message);
    console.error('   Server will still run but API calls will fail until DB is available.');
  });

// ── DB guard middleware ────────────────────────────────────────────────────────
const requireDB = (req, res, next) => {
  if (!dbConnected) {
    return res.status(503).json({
      message: '⚠️ Database not connected. Please make sure MongoDB is running on your machine (mongod). Then restart the server.'
    });
  }
  next();
};

// ── Health Check ──────────────────────────────────────────────────────────────
app.get('/', (req, res) => res.json({
  message: 'Skill Gap API Running ✅',
  db: dbConnected ? 'Connected ✅' : 'Disconnected ❌'
}));
app.get('/api/health', (req, res) => res.json({
  status: 'ok',
  db: dbConnected ? 'connected' : 'disconnected',
  timestamp: new Date().toISOString()
}));

// ── API Routes (guarded by DB check) ─────────────────────────────────────────
app.use('/api/auth',            requireDB, authRoutes);
app.use('/api/users',           requireDB, userRoutes);
app.use('/api/analysis',        requireDB, analysisRoutes);
app.use('/api/recommendations', requireDB, recommendationRoutes);
app.use('/api/assessments',     requireDB, assessmentRoutes);

// ── Global Error Handler ─────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('💥 Unhandled error:', err.stack);
  res.status(500).json({ message: err.message || 'Internal Server Error' });
});

// ── Start Server ──────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`   Waiting for MongoDB connection...`);
});
