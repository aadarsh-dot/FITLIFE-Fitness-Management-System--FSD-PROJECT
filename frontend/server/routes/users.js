import express from 'express';
import User from '../models/User.js';

const router = express.Router();

// GET /api/users  - list all users (admin)
router.get('/', async (req, res) => {
    try {
        const users = await User.find({}, { password: 0 }).sort({ createdAt: -1 });
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch users.' });
    }
});

// DELETE /api/users/:id  - delete user (admin)
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await User.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'User not found.' });
        res.json({ message: 'User deleted.' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete user.' });
    }
});

export default router;
