const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/candidates', require('./routes/candidates'));
app.use('/api/vote', require('./routes/vote'));
app.use('/api/admin', require('./routes/admin'));

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/tn-voting-system';
mongoose.connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB');
    // Auto-seed if empty
    const Candidate = require('./models/Candidate');
    const count = await Candidate.countDocuments();
    if (count === 0) {
      const initialCandidates = [
        { name: 'M. K. Stalin', party: 'DMK', symbol: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/DMK_Logo.svg/1200px-DMK_Logo.svg.png' },
        { name: 'Edappadi K. Palaniswami', party: 'AIADMK', symbol: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cf/Two_leaves_symbol.svg/1024px-Two_leaves_symbol.svg.png' },
        { name: 'K. Annamalai', party: 'BJP', symbol: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Bharatiya_Janata_Party_logo.svg/1200px-Bharatiya_Janata_Party_logo.svg.png' },
        { name: 'K. S. Alagiri', party: 'Congress', symbol: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Indian_National_Congress_hand_symbol.svg/1200px-Indian_National_Congress_hand_symbol.svg.png' }
      ];
      await Candidate.insertMany(initialCandidates);
      console.log('Auto-seeded initial candidates');
    }
  })
  .catch(err => console.error('MongoDB connection error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
