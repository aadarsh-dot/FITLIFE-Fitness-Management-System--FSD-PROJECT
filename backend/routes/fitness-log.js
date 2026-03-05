import express from 'express';
import ProgressLog from '../models/ProgressLog.js';

const router = express.Router();

// GET all logs for a user
router.get('/:userId', async (req, res) => {
    try {
        const logs = await ProgressLog.find({ userId: req.params.userId })
            .sort({ createdAt: 1 });
        res.json(logs);
    } catch (err) {
        res.status(500).json({ message: 'Failed to fetch logs', error: err.message });
    }
});

// POST – add or update today's log (upsert by userId + date)
router.post('/:userId', async (req, res) => {
    try {
        const { date, weight, calories, workouts } = req.body;
        const log = await ProgressLog.findOneAndUpdate(
            { userId: req.params.userId, date },
            { weight, calories, workouts },
            { upsert: true, new: true, setDefaultsOnInsert: true }
        );
        res.status(201).json(log);
    } catch (err) {
        res.status(500).json({ message: 'Failed to save log', error: err.message });
    }
});

// DELETE all logs for a user
router.delete('/:userId', async (req, res) => {
    try {
        await ProgressLog.deleteMany({ userId: req.params.userId });
        res.json({ message: 'All logs cleared' });
    } catch (err) {
        res.status(500).json({ message: 'Failed to clear logs', error: err.message });
    }
});

export default router;
