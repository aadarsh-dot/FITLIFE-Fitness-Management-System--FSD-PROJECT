import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Load .env from backend/ folder (same directory as this file)
dotenv.config();

// Route imports
import authRoutes from './routes/auth.js';
import workoutRoutes from './routes/workouts.js';
import statsRoutes from './routes/stats.js';
import feedbackRoutes from './routes/feedback.js';
import userRoutes from './routes/users.js';
import seedRoutes from './routes/seed.js';
import myProgressRoutes from './routes/my-progress.js';
import fitnessLogRoutes from './routes/fitness-log.js';
import messageRoutes from './routes/messages.js';
import articleRoutes from './routes/articles.js';
import membershipRoutes from './routes/memberships.js';

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    console.error('❌  MONGO_URI is not defined in backend/.env');
    process.exit(1);
}

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors({
    origin: [
        'http://localhost:5173',
        'http://localhost:5174',
        'http://localhost:3000',
    ],
    credentials: true,
}));
app.use(express.json());

// ─── Routes ───────────────────────────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/users', userRoutes);
app.use('/api/seed', seedRoutes);
app.use('/api/my-progress', myProgressRoutes);
app.use('/api/fitness-log', fitnessLogRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/articles', articleRoutes);
app.use('/api/memberships', membershipRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    const state = mongoose.connection.readyState;
    const stateMap = { 0: 'disconnected', 1: 'connected', 2: 'connecting', 3: 'disconnecting' };
    res.json({
        status: 'ok',
        db: stateMap[state] || 'unknown',
        dbState: state,
    });
});

// ─── Connect MongoDB Atlas & Start ────────────────────────────────────────────
console.log('🔌  Connecting to MongoDB Atlas...');

mongoose.connect(MONGO_URI, {
    dbName: 'gym_management',
    // Fix for SSL/TLS issues on Windows with Node.js + MongoDB Atlas
    tls: true,
    serverSelectionTimeoutMS: 15000,
    socketTimeoutMS: 45000,
    family: 4, // Use IPv4, avoids IPv6 issues on Windows
})
    .then(() => {
        console.log('✅  MongoDB Atlas connected  →  db: gym_management');
        app.listen(PORT, () => {
            console.log(`🚀  Backend server running  →  http://localhost:${PORT}`);
            console.log(`📋  API endpoints:`);
            console.log(`    GET  /api/health`);
            console.log(`    POST /api/auth/register`);
            console.log(`    POST /api/auth/login`);
            console.log(`    GET  /api/workouts`);
            console.log(`    GET  /api/seed       (first-time DB seed)`);
        });
    })
    .catch((err) => {
        console.error('❌  MongoDB connection failed:', err.message);
        console.error('\n💡  Troubleshooting tips:');
        console.error('    1. Check your MONGO_URI in backend/.env');
        console.error('    2. Whitelist your IP in Atlas → Network Access → Add 0.0.0.0/0');
        console.error('    3. Check Atlas username/password are correct');
        process.exit(1);
    });
