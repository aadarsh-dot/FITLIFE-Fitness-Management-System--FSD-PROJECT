import express from 'express';
import Feedback from '../models/Feedback.js';

const router = express.Router();

// GET /api/feedback  - get all feedback
router.get('/', async (req, res) => {
    try {
        const feedback = await Feedback.find().sort({ createdAt: -1 }).limit(50);
        res.json(feedback);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch feedback.' });
    }
});

// POST /api/feedback  - submit feedback
router.post('/', async (req, res) => {
    try {
        const { userId, userName, text } = req.body;
        if (!userId || !text) {
            return res.status(400).json({ error: 'userId and text are required.' });
        }
        const feedback = await Feedback.create({ userId, userName: userName || 'Anonymous', text });
        res.status(201).json(feedback);
    } catch (err) {
        res.status(500).json({ error: 'Failed to save feedback.' });
    }
});

export default router;
