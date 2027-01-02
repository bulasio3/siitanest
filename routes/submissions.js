const express = require('express');
const Submission = require('../models/Submission');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Public: submit partner, volunteer, support, admissions, or newsletter form
router.post('/', async (req, res) => {
  try {
    const { type, name, email, organization, message } = req.body || {};
    const validTypes = ['partner', 'volunteer', 'support', 'admissions', 'newsletter'];
    if (!validTypes.includes(type) || !email) {
      return res.status(400).json({ error: 'Valid submission type and email are required.' });
    }

    const doc = await Submission.create({
      type,
      name: String(name || '').trim(),
      email: String(email).trim().toLowerCase(),
      organization: String(organization || '').trim(),
      message: String(message || '').trim(),
    });

    return res.status(201).json({ id: doc._id, message: 'Submission received.' });
  } catch (err) {
    console.error('Submission error:', err);
    return res.status(500).json({ error: 'Failed to save submission.' });
  }
});

// Admin: view submissions
router.get('/', requireAdmin, async (req, res) => {
  try {
    const items = await Submission.find().sort({ createdAt: -1 }).limit(200).lean();
    return res.json(items);
  } catch (err) {
    console.error('List submissions error:', err);
    return res.status(500).json({ error: 'Failed to load submissions.' });
  }
});

// Admin: update submission status
router.patch('/:id', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body || {};
    if (!['new', 'reviewed', 'archived'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status.' });
    }
    const updated = await Submission.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!updated) {
      return res.status(404).json({ error: 'Submission not found.' });
    }
    return res.json(updated);
  } catch (err) {
    console.error('Update submission error:', err);
    return res.status(500).json({ error: 'Failed to update submission.' });
  }
});

module.exports = router;
