const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  job:         { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
  applicant:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name:        { type: String, required: true },
  email:       { type: String, required: true },
  phone:       { type: String, required: true },
  education:   { type: String, default: '' },
  experience:  { type: String, default: '' },
  skills:      [String],
  coverLetter: { type: String, default: '' },
  resume:      { type: String, default: '' },
  status:      { type: String, enum: ['pending','reviewed','shortlisted','rejected'], default: 'pending' },
}, { timestamps: true });

applicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);