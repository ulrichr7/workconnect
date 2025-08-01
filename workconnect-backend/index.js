import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';
import authRoutes from './routes/authRoutes.js'; // ✅ Make sure the filename matches
import jobRoutes from './routes/jobRoutes.js'; 

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const prisma = new PrismaClient();

// ✅ Middleware (order matters!)
app.use(cors());
app.use(express.json()); // ✅ This must come BEFORE any routes that access req.body
app.use('/api/jobs', jobRoutes);

// ✅ Routes
app.use('/api/auth', authRoutes); // Auth routes

app.get('/', (req, res) => {
  res.send('WorkConnect Rwanda API is running 🚀');
});

// Example: Get all users
app.get('/api/users', async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ✅ Start server
app.listen(PORT, () => {
  console.log(`✅ Server is listening on port ${PORT}`);
});