import express from 'express';
import MyProgress from '../models/MyProgress.js';

const router = express.Router();

// GET /api/my-progress/:userId - Get user's progress
router.get('/:userId', async (req, res) => {
    try {
        let progress = await MyProgress.findOne({ userId: req.params.userId });
        if (!progress) {
            progress = await MyProgress.create({
                userId: req.params.userId,
                workoutDays: 0,
                foodTrackedDays: 0,
                meals: [],
            });
        }
        res.json(progress);
    } catch (err) {
        console.error('Get my-progress error:', err.message);
        res.status(500).json({ error: 'Failed to fetch my-progress.' });
    }
});

// PUT /api/my-progress/:userId - Update workout/food tracked days
router.put('/:userId', async (req, res) => {
    try {
        const { workoutDays, foodTrackedDays } = req.body;
        const update = {};
        if (workoutDays !== undefined) update.workoutDays = workoutDays;
        if (foodTrackedDays !== undefined) update.foodTrackedDays = foodTrackedDays;

        const progress = await MyProgress.findOneAndUpdate(
            { userId: req.params.userId },
            { $set: update },
            { new: true, upsert: true }
        );
        res.json(progress);
    } catch (err) {
        console.error('Update my-progress error:', err.message);
        res.status(500).json({ error: 'Failed to update my-progress.' });
    }
});

// POST /api/my-progress/:userId/meals - Add a meal
router.post('/:userId/meals', async (req, res) => {
    try {
        const { id, name, amount, unit, calories, protein, carbs, fat } = req.body;

        const progress = await MyProgress.findOneAndUpdate(
            { userId: req.params.userId },
            {
                $push: {
                    meals: {
                        id,
                        name,
                        amount,
                        unit,
                        calories,
                        protein,
                        carbs,
                        fat,
                        date: new Date(),
                    },
                },
            },
            { new: true, upsert: true }
        );
        res.json(progress);
    } catch (err) {
        console.error('Add meal error:', err.message);
        res.status(500).json({ error: 'Failed to add meal.' });
    }
});

// DELETE /api/my-progress/:userId/meals/:mealId - Remove a meal
router.delete('/:userId/meals/:mealId', async (req, res) => {
    try {
        const progress = await MyProgress.findOneAndUpdate(
            { userId: req.params.userId },
            { $pull: { meals: { id: req.params.mealId } } },
            { new: true }
        );
        res.json(progress);
    } catch (err) {
        console.error('Delete meal error:', err.message);
        res.status(500).json({ error: 'Failed to delete meal.' });
    }
});

// DELETE /api/my-progress/:userId - Reset progress
router.delete('/:userId', async (req, res) => {
    try {
        const progress = await MyProgress.findOneAndUpdate(
            { userId: req.params.userId },
            {
                $set: {
                    workoutDays: 0,
                    foodTrackedDays: 0,
                    meals: [],
                },
            },
            { new: true, upsert: true }
        );
        res.json(progress);
    } catch (err) {
        console.error('Reset progress error:', err.message);
        res.status(500).json({ error: 'Failed to reset progress.' });
    }
});

export default router;
