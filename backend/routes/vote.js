const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Candidate = require('../models/Candidate');
const Vote = require('../models/Vote');
const { authMiddleware } = require('../middleware/auth');
const { encrypt, hash } = require('../utils/crypto');

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { candidateId } = req.body;
    const userId = req.user.id;

    // Check if user has already voted
    const user = await User.findById(userId);
    if (user.hasVoted) {
      return res.status(400).json({ message: 'You have already cast your vote.' });
    }

    // Check if candidate exists
    const candidate = await Candidate.findById(candidateId);
    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found.' });
    }

    // Encrypt the vote (candidateId) and generate integrity hash
    const encryptedVote = encrypt(candidateId);
    const integrityHash = hash(candidateId + userId + Date.now());

    // Create Vote record
    const newVote = new Vote({
      encryptedVote,
      hash: integrityHash,
      voterId: user.voterId
    });

    await newVote.save();

    // Update candidate vote count and user hasVoted flag
    candidate.voteCount += 1;
    await candidate.save();

    user.hasVoted = true;
    await user.save();

    res.json({ message: 'Vote cast successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
