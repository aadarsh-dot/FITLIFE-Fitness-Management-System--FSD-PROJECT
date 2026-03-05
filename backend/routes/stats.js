import express from 'express';
import Stats from '../models/Stats.js';

const router = express.Router();

// GET /api/stats/:userId
router.get('/:userId', async (req, res) => {
    try {
        let stats = await Stats.findOne({ userId: req.params.userId });
        if (!stats) {
            stats = await Stats.create({ userId: req.params.userId });
        }
        res.json(stats);
    } catch (err) {
        console.error('Get stats error:', err.message);
        res.status(500).json({ error: 'Failed to fetch stats.' });
    }
});

// PUT /api/stats/:userId — partial update
router.put('/:userId', async (req, res) => {
    try {
        const allowed = ['workouts', 'calories', 'weight', 'streak', 'height'];
        const update = {};
        for (const key of allowed) {
            if (req.body[key] !== undefined) update[key] = req.body[key];
        }

        const stats = await Stats.findOneAndUpdate(
            { userId: req.params.userId },
            { $set: update },
            { new: true, upsert: true }
        );
        res.json(stats);
    } catch (err) {
        console.error('Update stats error:', err.message);
        res.status(500).json({ error: 'Failed to update stats.' });
    }
});

// DELETE /api/stats/:userId — reset to zeros
router.delete('/:userId', async (req, res) => {
    try {
        const stats = await Stats.findOneAndUpdate(
            { userId: req.params.userId },
            { $set: { workouts: 0, calories: 0, weight: 0, streak: 0, height: 0 } },
            { new: true, upsert: true }
        );
        res.json(stats);
    } catch (err) {
        console.error('Reset stats error:', err.message);
        res.status(500).json({ error: 'Failed to reset stats.' });
    }
});

export default router;
