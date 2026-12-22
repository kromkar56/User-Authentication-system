const express = require('express');
const User = require('../models/User');
const { protect, adminOnly } = require('../middleware/auth');

const router = express.Router();

// GET /api/users - admin only
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({ users: users.map((u) => u.toPublic()) });
  } catch (err) {
    console.error('List users error:', err.message);
    res.status(500).json({ message: 'Something went wrong, try again' });
  }
});

module.exports = router;
