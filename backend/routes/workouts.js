import express from 'express';
import Workout from '../models/Workout.js';

const router = express.Router();

// GET /api/workouts
router.get('/', async (req, res) => {
    try {
        const workouts = await Workout.find().sort({ id: 1 });
        res.json(workouts);
    } catch (err) {
        console.error('Get workouts error:', err.message);
        res.status(500).json({ error: 'Failed to fetch workouts.' });
    }
});

// GET /api/workouts/:id
router.get('/:id', async (req, res) => {
    try {
        const workout = await Workout.findOne({ id: Number(req.params.id) });
        if (!workout) return res.status(404).json({ error: 'Workout not found.' });
        res.json(workout);
    } catch (err) {
        console.error('Get workout error:', err.message);
        res.status(500).json({ error: 'Failed to fetch workout.' });
    }
});

// POST /api/workouts  (Admin)
router.post('/', async (req, res) => {
    try {
        const { title, category, level, duration, image, description, videoId, exercises } = req.body;
        if (!title || !category || !level || !duration) {
            return res.status(400).json({ error: 'title, category, level and duration are required.' });
        }

        // Auto-increment numeric id
        const last = await Workout.findOne().sort({ id: -1 });
        const newId = last ? last.id + 1 : 1;

        const workout = await Workout.create({
            id: newId, title, category, level, duration,
            image: image || 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80',
            description: description || 'Workout plan added by admin.',
            videoId: videoId || 'ml6cT4AZdqI',
            exercises: exercises || [],
        });
        res.status(201).json(workout);
    } catch (err) {
        console.error('Create workout error:', err.message);
        res.status(500).json({ error: 'Failed to create workout.' });
    }
});

// DELETE /api/workouts/:id  (Admin)
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await Workout.findOneAndDelete({ id: Number(req.params.id) });
        if (!deleted) return res.status(404).json({ error: 'Workout not found.' });
        res.json({ message: 'Workout deleted successfully.' });
    } catch (err) {
        console.error('Delete workout error:', err.message);
        res.status(500).json({ error: 'Failed to delete workout.' });
    }
});

// PUT /api/workouts/:id  (Admin)
router.put('/:id', async (req, res) => {
    try {
        const { title, category, level, duration, image, description, videoId, exercises } = req.body;
        const updated = await Workout.findOneAndUpdate(
            { id: Number(req.params.id) },
            { title, category, level, duration, image, description, videoId, exercises },
            { new: true }
        );
        if (!updated) return res.status(404).json({ error: 'Workout not found.' });
        res.json(updated);
    } catch (err) {
        console.error('Update workout error:', err.message);
        res.status(500).json({ error: 'Failed to update workout.' });
    }
});

export default router;
