const mongoose = require('mongoose');

const industryProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    companyName: { type: String, required: true },
    industry: { type: String, default: 'Information Technology' },
    website: { type: String, default: '' },
    description: { type: String, default: '' },
    companySize: { type: String, default: '50-200' },
    location: { type: String, default: 'Bengaluru, India' },
    verificationDocumentUrl: { type: String, default: '' },
    isVerifiedCompany: { type: Boolean, default: true },
    activeJobsCount: { type: Number, default: 0 },
    hiredCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('IndustryProfile', industryProfileSchema);
