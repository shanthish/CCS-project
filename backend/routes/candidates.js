const express = require('express');
const router = express.Router();
const Candidate = require('../models/Candidate');
const { authMiddleware } = require('../middleware/auth');

// Get all candidates
router.get('/', authMiddleware, async (req, res) => {
  try {
    const candidates = await Candidate.find();
    res.json(candidates);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Seed candidates (for development/initial setup)
router.post('/seed', async (req, res) => {
  try {
    const count = await Candidate.countDocuments();
    if (count > 0) return res.status(400).json({ message: 'Candidates already seeded' });

    const initialCandidates = [
      { name: 'M. K. Stalin', party: 'DMK', symbol: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/DMK_Logo.svg/1200px-DMK_Logo.svg.png' },
      { name: 'Edappadi K. Palaniswami', party: 'AIADMK', symbol: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Two_leaves_symbol.svg/1024px-Two_leaves_symbol.svg.png' },
      { name: 'K. Annamalai', party: 'BJP', symbol: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Bharatiya_Janata_Party_logo.svg/1200px-Bharatiya_Janata_Party_logo.svg.png' },
      { name: 'K. S. Alagiri', party: 'Congress', symbol: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Indian_National_Congress_hand_symbol.svg/1200px-Indian_National_Congress_hand_symbol.svg.png' }
    ];

    await Candidate.insertMany(initialCandidates);
    res.json({ message: 'Candidates seeded successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
