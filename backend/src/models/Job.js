const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    companyId: { type: mongoose.Schema.Types.ObjectId, ref: 'IndustryProfile' },
    companyName: { type: String, required: true },
    title: { type: String, required: true },
    type: { type: String, enum: ['JOB', 'INTERNSHIP'], default: 'JOB' },
    employmentType: { type: String, enum: ['Full-Time', 'Part-Time', 'Contract', 'Internship'], default: 'Full-Time' },
    location: { type: String, default: 'Bengaluru / Hybrid' },
    workMode: { type: String, enum: ['Remote', 'Hybrid', 'On-Site'], default: 'Hybrid' },
    salaryRange: { type: String, default: '₹12 - ₹18 LPA' },
    stipend: { type: String, default: '' },
    durationMonths: { type: Number, default: 0 },
    description: { type: String, required: true },
    responsibilities: [{ type: String }],
    requiredSkills: [
      {
        skillName: { type: String, required: true },
        minProficiency: { type: Number, default: 60 },
        isMandatory: { type: Boolean, default: true },
      },
    ],
    minCGPA: { type: Number, default: 6.0 },
    eligibleBranches: [{ type: String }],
    eligibleYears: [{ type: String }],
    deadline: { type: Date, required: true },
    active: { type: Boolean, default: true },
    applicantCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Job', jobSchema);
