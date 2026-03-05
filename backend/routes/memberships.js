import express from 'express';
import Membership from '../models/Membership.js';

const router = express.Router();

// Get all membership plans (for admin)
router.get('/plans/all', async (req, res) => {
  try {
    const plans = await Membership.find().sort({ createdAt: -1 });
    res.json(plans);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get user's membership
router.get('/:userId', async (req, res) => {
  try {
    const membership = await Membership.findOne({ userId: req.params.userId });
    res.json(membership || { status: 'free' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create/Purchase membership
router.post('/', async (req, res) => {
  try {
    const membership = new Membership(req.body);
    await membership.save();
    res.status(201).json(membership);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update membership (admin - renewal, expiry, etc.)
router.put('/:id', async (req, res) => {
  try {
    const membership = await Membership.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(membership);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Cancel membership
router.patch('/:id/cancel', async (req, res) => {
  try {
    const membership = await Membership.findByIdAndUpdate(
      req.params.id,
      { status: 'cancelled' },
      { new: true }
    );
    res.json(membership);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
