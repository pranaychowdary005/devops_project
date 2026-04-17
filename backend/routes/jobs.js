const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Job = require('../models/Job');
const { protect, recruiterOnly } = require('../middleware/auth');

if (!fs.existsSync('./uploads')) fs.mkdirSync('./uploads', { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, './uploads/'),
  filename: (req, file, cb) => cb(null, 'job_' + Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// GET ALL JOBS
router.get('/', async (req, res) => {
  try {
    const { search, location, jobType } = req.query;
    const filter = { isActive: true };

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { role: { $regex: search, $options: 'i' } },
        { skills: { $elemMatch: { $regex: search, $options: 'i' } } }
      ];
    }
    if (location) filter.location = { $regex: location, $options: 'i' };
    if (jobType) filter.jobType = jobType;

    const jobs = await Job.find(filter)
      .populate('recruiter', 'name companyName companyLogo')
      .sort({ createdAt: -1 });

    res.json(jobs);
  } catch (err) {
    console.error('Get jobs error:', err);
    res.status(500).json({ message: err.message });
  }
});

// GET MY JOBS
router.get('/my', protect, recruiterOnly, async (req, res) => {
  try {
    const jobs = await Job.find({ recruiter: req.user._id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET SINGLE JOB
router.get('/:id', async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('recruiter', 'name companyName companyLogo companyWebsite companyDescription');
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE JOB
router.post('/', protect, recruiterOnly, upload.array('images', 5), async (req, res) => {
  try {
    const { title, role, description, ctc, location, jobType, deadline } = req.body;

    if (!title || !role || !description || !ctc || !location) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    let requirements = [];
    let skills = [];

    try { requirements = req.body.requirements ? JSON.parse(req.body.requirements) : []; } catch(e) { requirements = []; }
    try { skills = req.body.skills ? JSON.parse(req.body.skills) : []; } catch(e) { skills = []; }

    const images = req.files ? req.files.map(f => f.filename) : [];

    const job = await Job.create({
      recruiter: req.user._id,
      title, role, description, ctc, location,
      jobType: jobType || 'Full-time',
      requirements, skills, images,
      deadline: deadline || null
    });

    res.status(201).json(job);
  } catch (err) {
    console.error('Create job error:', err);
    res.status(500).json({ message: err.message });
  }
});

// UPDATE JOB
router.put('/:id', protect, recruiterOnly, async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, recruiter: req.user._id });
    if (!job) return res.status(404).json({ message: 'Job not found' });

    const fields = ['title', 'role', 'description', 'ctc', 'location', 'jobType', 'isActive'];
    fields.forEach(f => { if (req.body[f] !== undefined) job[f] = req.body[f]; });

    await job.save();
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE JOB
router.delete('/:id', protect, recruiterOnly, async (req, res) => {
  try {
    await Job.findOneAndDelete({ _id: req.params.id, recruiter: req.user._id });
    res.json({ message: 'Job deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;