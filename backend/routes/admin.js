const express = require('express');
const router = express.Router();
const Candidate = require('../models/Candidate');
const Vote = require('../models/Vote');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

router.get('/results', authMiddleware, adminMiddleware, async (req, res) => {
  try {
    const candidates = await Candidate.find().select('name party voteCount');
    const totalVotes = await Vote.countDocuments();
    
    res.json({
      candidates,
      totalVotes
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
