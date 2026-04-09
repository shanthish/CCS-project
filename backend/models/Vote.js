const mongoose = require('mongoose');

const voteSchema = new mongoose.Schema({
  encryptedVote: { type: String, required: true },
  hash: { type: String, required: true }, // Integrity hash
  voterId: { type: String, required: true, unique: true }, // To prevent double voting at DB level too
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Vote', voteSchema);
