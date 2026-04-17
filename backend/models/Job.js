const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  recruiter:         { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title:             { type: String, required: true },
  role:              { type: String, required: true },
  description:       { type: String, required: true },
  requirements:      [String],
  ctc:               { type: String, required: true },
  location:          { type: String, required: true },
  jobType:           { type: String, enum: ['Full-time','Part-time','Internship','Contract'], default: 'Full-time' },
  skills:            [String],
  images:            [String],
  deadline:          { type: Date, default: null },
  isActive:          { type: Boolean, default: true },
  applicationsCount: { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);