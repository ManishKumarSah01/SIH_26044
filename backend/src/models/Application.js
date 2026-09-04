const mongoose = require('mongoose');

const APPLICATION_STATUSES = [
  'APPLIED',
  'UNDER_REVIEW',
  'SHORTLISTED',
  'INTERVIEW',
  'SELECTED',
  'REJECTED',
];

const applicationSchema = new mongoose.Schema(
  {
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    status: {
      type: String,
      enum: APPLICATION_STATUSES,
      default: 'APPLIED',
    },
    matchScore: { type: Number, default: 0 },
    matchDetails: {
      overallScore: Number,
      skillScore: Number,
      assessmentScore: Number,
      projectScore: Number,
      experienceScore: Number,
      matchedSkills: [String],
      partialSkills: [String],
      missingSkills: [String],
      explanation: String,
    },
    interviewSchedule: {
      date: Date,
      time: String,
      link: String,
      notes: String,
    },
    notes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
module.exports.APPLICATION_STATUSES = APPLICATION_STATUSES;
