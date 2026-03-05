import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

// Route imports
import authRoutes from './routes/auth.js';
import workoutRoutes from './routes/workouts.js';
import statsRoutes from './routes/stats.js';
import feedbackRoutes from './routes/feedback.js';
import userRoutes from './routes/users.js';
import seedRoutes from './routes/seed.js';

dotenv.config({ path: path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../.env') });

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// --- Middleware ---
app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:3000'], credentials: true }));
app.use(express.json());

// --- Routes ---
app.use('/api/auth', authRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/users', userRoutes);
app.use('/api/seed', seedRoutes);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

// --- Connect to MongoDB Atlas & Start Server ---
if (!MONGO_URI) {
    console.error('❌  MONGO_URI is not set in .env file');
    process.exit(1);
}

mongoose
    .connect(MONGO_URI, { dbName: 'gym_management' })
    .then(() => {
        console.log('✅  Connected to MongoDB Atlas (gym_management)');
        app.listen(PORT, () => {
            console.log(`🚀  Server running on http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('❌  MongoDB connection error:', err.message);
        process.exit(1);
    });
