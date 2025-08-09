// server/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/authRoutes');
const techRoutes = require('./routes/techRoutes');
const contentRoutes = require('./routes/contentRoutes');
const chatbotRoutes = require('./routes/chatbotRoutes');

connectDB();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/tech', techRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/chatbot', chatbotRoutes);

app.get('/', (req,res) => res.send('ASE Mentoring API running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
