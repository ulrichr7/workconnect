// routes/jobRoutes.js
import express from 'express';
import { PrismaClient } from '@prisma/client';
import { verifyToken } from '../middleware/authMiddleware.js';

const prisma = new PrismaClient();
const router = express.Router();

// ✅ Create a job (protected)
router.post('/', verifyToken, async (req, res) => {
  const { title, description, location } = req.body;
  const userId = req.user.id;

  if (!title || !description || !location) {
    return res.status(400).json({ message: 'Title, description, and location are required' });
  }

  try {
    const job = await prisma.job.create({
      data: {
        title,
        description,
        location,
        postedById: userId,
      },
    });

    res.status(201).json({ message: 'Job posted successfully', job });
  } catch (err) {
    console.error('Error posting job:', err);
    res.status(500).json({ message: 'Failed to post job', error: err.message });
  }
});

// ✅ Get all jobs (public)
router.get('/', async (req, res) => {
  try {
    const jobs = await prisma.job.findMany({
      include: {
        postedBy: {
          select: { id: true, name: true, email: true },
        },
      },
    });
    res.json(jobs);
  } catch (err) {
    console.error('Error fetching jobs:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// ✅ Update a job (protected)
router.patch('/:id', verifyToken, async (req, res) => {
  const jobId = parseInt(req.params.id);
  const userId = req.user.id;
  const { title, description, location } = req.body;

  try {
    const job = await prisma.job.findUnique({
      where: { id: jobId },
    });

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.postedById !== userId) {
      return res.status(403).json({ message: 'Not authorized to update this job' });
    }

    const updatedJob = await prisma.job.update({
      where: { id: jobId },
      data: {
        title: title || job.title,
        description: description || job.description,
        location: location || job.location,
      },
    });

    res.json({ message: 'Job updated successfully', job: updatedJob });
  } catch (err) {
    console.error('Error updating job:', err);
    res.status(500).json({ message: 'Failed to update job', error: err.message });
  }
});

// ✅ Delete a job (protected)
router.delete('/:id', verifyToken, async (req, res) => {
  const jobId = parseInt(req.params.id);
  const userId = req.user.id;

  try {
    const job = await prisma.job.findUnique({
      where: { id: jobId },
    });

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.postedById !== userId) {
      return res.status(403).json({ message: 'Not authorized to delete this job' });
    }

    await prisma.job.delete({
      where: { id: jobId },
    });

    res.json({ message: 'Job deleted successfully' });
  } catch (err) {
    console.error('Error deleting job:', err);
    res.status(500).json({ message: 'Failed to delete job', error: err.message });
  }
});

export default router;