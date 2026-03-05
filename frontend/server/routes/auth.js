import express from 'express';
import User from '../models/User.js';
import Stats from '../models/Stats.js';

const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res) => {
    try {
        const { name, email, password, age } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Name, email and password are required.' });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(409).json({ error: 'Email already exists.' });
        }

        const newUser = await User.create({ name, email, password, age });

        // Create a default stats record for the user
        await Stats.create({ userId: newUser._id });

        const userObj = {
            _id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            age: newUser.age,
            role: newUser.role,
            goals: newUser.goals,
        };

        res.status(201).json({ message: 'User registered successfully.', user: userObj });
    } catch (err) {
        console.error('Register error:', err);
        res.status(500).json({ error: 'Server error during registration.' });
    }
});

// POST /api/auth/login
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

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Invalid credentials.' });
        }

        const userObj = {
            _id: user._id,
            name: user.name,
            email: user.email,
            age: user.age,
            role: user.role,
            goals: user.goals,
        };

        res.json({ message: 'Login successful.', user: userObj });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ error: 'Server error during login.' });
    }
});

export default router;
