import express from 'express';
import User from '../models/User.js';
import Stats from '../models/Stats.js';

const router = express.Router();

// ─── POST /api/auth/register ──────────────────────────────────────────────────
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, age, medicalCondition, role } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Name, email and password are required.' });
        }

        // Check if email already exists
        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing) {
            return res.status(409).json({ error: 'Email already in use.' });
        }

        const newUser = await User.create({
            name,
            email,
            username: email,
            password,
            age,
            medicalCondition: medicalCondition?.trim() || '',
            role: role || 'user'
        });

        // Create default stats for this user
        await Stats.create({ userId: newUser._id });

        res.status(201).json({
            message: 'User registered successfully.',
            user: sanitizeUser(newUser),
        });
    } catch (err) {
        console.error('Register error:', err.message);
        res.status(500).json({ error: 'Server error during registration.' });
    }
});

// ─── POST /api/auth/login ─────────────────────────────────────────────────────
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ error: 'Username/email and password are required.' });
        }

        // Login with username OR email
        const user = await User.findOne({
            $or: [
                { username: username.toLowerCase() },
                { email: username.toLowerCase() },
            ],
        });

        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials.' });
        }

        const passwordMatch = await user.comparePassword(password);
        if (!passwordMatch) {
            return res.status(401).json({ error: 'Invalid credentials.' });
        }

        res.json({ message: 'Login successful.', user: sanitizeUser(user) });
    } catch (err) {
        console.error('Login error:', err.message);
        res.status(500).json({ error: 'Server error during login.' });
    }
});

// Helper: strip password from user object
function sanitizeUser(user) {
    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        role: user.role,
        goals: user.goals,
    };
}

export default router;
