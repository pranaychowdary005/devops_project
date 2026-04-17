const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const Application = require('../models/Application');
const Job = require('../models/Job');
const { protect, recruiterOnly, studentOnly } = require('../middleware/auth');

if (!fs.existsSync('./uploads')) fs.mkdirSync('./uploads', { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, './uploads/'),
  filename: (req, file, cb) => cb(null, 'resume_' + Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage, limits: { fileSize: 5 * 1024 * 1024 } });

// APPLY FOR JOB
router.post('/', protect, studentOnly, upload.single('resume'), async (req, res) => {
  try {
    const { jobId, name, email, phone, education, experience, coverLetter } = req.body;

    if (!jobId || !name || !email || !phone) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    const existing = await Application.findOne({ job: jobId, applicant: req.user._id });
    if (existing) return res.status(400).json({ message: 'You already applied for this job' });

    let skills = [];
    try { skills = req.body.skills ? JSON.parse(req.body.skills) : []; } catch(e) { skills = []; }

    const application = await Application.create({
      job: jobId,
      applicant: req.user._id,
      name, email, phone,
      education: education || '',
      experience: experience || '',
      skills,
      coverLetter: coverLetter || '',
      resume: req.file ? req.file.filename : ''
    });

    await Job.findByIdAndUpdate(jobId, { $inc: { applicationsCount: 1 } });

    res.status(201).json(application);
  } catch (err) {
    console.error('Apply error:', err);
    res.status(500).json({ message: err.message });
  }
});

// MY APPLICATIONS - student
router.get('/my', protect, studentOnly, async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate('job', 'title role ctc location jobType')
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET APPLICANTS FOR A JOB - recruiter
router.get('/job/:jobId', protect, recruiterOnly, async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.jobId, recruiter: req.user._id });
    if (!job) return res.status(403).json({ message: 'Not authorized' });

    const applications = await Application.find({ job: req.params.jobId })
      .sort({ createdAt: -1 });
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE STATUS - recruiter
router.put('/:id/status', protect, recruiterOnly, async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate('job');
    if (!application) return res.status(404).json({ message: 'Application not found' });

    if (application.job.recruiter.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    application.status = req.body.status;
    await application.save();
    res.json(application);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;