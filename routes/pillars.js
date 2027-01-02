const express = require('express');
const Pillar = require('../models/Pillar');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Public: get published pillars for homepage
router.get('/', async (req, res) => {
  try {
    const pillars = await Pillar.find({ published: true }).sort({ order: 1, createdAt: 1 }).lean();
    return res.json(pillars);
  } catch (err) {
    console.error('Fetch pillars error:', err);
    return res.status(500).json({ error: 'Failed to load core pillars.' });
  }
});

// Admin: get all pillars (published + drafts)
router.get('/all', requireAdmin, async (req, res) => {
  try {
    const pillars = await Pillar.find().sort({ order: 1, createdAt: 1 }).lean();
    return res.json(pillars);
  } catch (err) {
    console.error('Fetch all pillars error:', err);
    return res.status(500).json({ error: 'Failed to load pillars.' });
  }
});

// Admin: create pillar
router.post('/', requireAdmin, async (req, res) => {
  try {
    const { title, icon, shortDescription, fullDetails, order, published } = req.body || {};
    if (!title || !shortDescription) {
      return res.status(400).json({ error: 'Title and short description are required.' });
    }

    const pillar = await Pillar.create({
      title: String(title).trim(),
      icon: ['home', 'graduation', 'wrench', 'heart', 'sprout', 'book'].includes(icon) ? icon : 'heart',
      shortDescription: String(shortDescription).trim(),
      fullDetails: String(fullDetails || '').trim(),
      order: Number.isFinite(Number(order)) ? Number(order) : 0,
      published: published !== false,
    });

    return res.status(201).json(pillar);
  } catch (err) {
    console.error('Create pillar error:', err);
    return res.status(500).json({ error: 'Failed to create pillar.' });
  }
});

// Admin: update pillar
router.put('/:id', requireAdmin, async (req, res) => {
  try {
    const updates = {};
    const { title, icon, shortDescription, fullDetails, order, published } = req.body || {};
    if (title !== undefined) updates.title = String(title).trim();
    if (icon !== undefined && ['home', 'graduation', 'wrench', 'heart', 'sprout', 'book'].includes(icon)) {
      updates.icon = icon;
    }
    if (shortDescription !== undefined) updates.shortDescription = String(shortDescription).trim();
    if (fullDetails !== undefined) updates.fullDetails = String(fullDetails).trim();
    if (order !== undefined) updates.order = Number(order) || 0;
    if (published !== undefined) updates.published = Boolean(published);

    const updated = await Pillar.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!updated) {
      return res.status(404).json({ error: 'Pillar not found.' });
    }
    return res.json(updated);
  } catch (err) {
    console.error('Update pillar error:', err);
    return res.status(500).json({ error: 'Failed to update pillar.' });
  }
});

// Admin: delete pillar
router.delete('/:id', requireAdmin, async (req, res) => {
  try {
    const deleted = await Pillar.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Pillar not found.' });
    }
    return res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    console.error('Delete pillar error:', err);
    return res.status(500).json({ error: 'Failed to delete pillar.' });
  }
});

module.exports = router;
