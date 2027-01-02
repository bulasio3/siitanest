require('dotenv').config();
const path = require('path');
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const mongoose = require('mongoose');

const authRoutes = require('./routes/auth');
const pillarRoutes = require('./routes/pillars');
const submissionRoutes = require('./routes/submissions');

const app = express();
const PORT = process.env.PORT || 10000;

app.use(
  helmet({
    contentSecurityPolicy: false,
  })
);
app.use(cors());
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (req, res) => {
  res.json({ ok: true, dbState: mongoose.connection.readyState });
});

app.use('/api/auth', authRoutes);
app.use('/api/pillars', pillarRoutes);
app.use('/api/submissions', submissionRoutes);

app.use(express.static(path.join(__dirname, 'public')));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

async function start() {
  if (!process.env.MONGODB_URI) {
    console.error('Missing MONGODB_URI environment variable.');
    process.exit(1);
  }

  // Temporary check: never prints the password
  try {
    const u = new URL(process.env.MONGODB_URI);
    console.log('DB user:', u.username, '| host:', u.host, '| password length:', u.password.length);
  } catch {
    console.log('MONGODB_URI is not a valid address');
  }

  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  app.listen(PORT, () => {
    console.log(`Siita Nest server running on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error('Startup error:', err);
  process.exit(1);
});
