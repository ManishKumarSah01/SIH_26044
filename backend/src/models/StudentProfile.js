const mongoose = require('mongoose');

const VERIFICATION_LEVELS = [
  'SELF_DECLARED',
  'ASSESSMENT_VERIFIED',
  'PROJECT_VERIFIED',
  'FACULTY_VERIFIED',
  'INDUSTRY_VERIFIED',
];

const studentProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    college: {
      type: String,
      default: 'Sagar Institute of Research & Technology - Excellence (SIRTE), Bhopal',
    },
    institutionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Institution',
    },
    branch: {
      type: String,
      default: 'Computer Science & Engineering',
    },
    year: {
      type: String,
      default: '3rd Year',
    },
    cgpa: {
      type: Number,
      default: 8.5,
      min: 0,
      max: 10,
    },
    careerGoal: {
      type: String,
      default: 'Full Stack Software Engineer',
    },
    preferredRoles: [{ type: String }],
    preferredLocation: { type: String, default: 'Bengaluru / Remote' },
    preferredWorkMode: { type: String, enum: ['Remote', 'Hybrid', 'On-Site', 'Any'], default: 'Hybrid' },
    
    skills: [
      {
        skillName: { type: String, required: true },
        category: { type: String, default: 'TECHNICAL' },
        proficiency: { type: Number, default: 50, min: 0, max: 100 },
        verificationLevel: {
          type: String,
          enum: VERIFICATION_LEVELS,
          default: 'SELF_DECLARED',
        },
        verifiedAt: { type: Date },
        verifiedBy: { type: String },
      },
    ],

    softSkills: [
      {
        name: String,
        rating: { type: Number, default: 70, min: 0, max: 100 },
      },
    ],

    projects: [
      {
        title: String,
        description: String,
        repoUrl: String,
        liveUrl: String,
        techStack: [String],
        verified: { type: Boolean, default: false },
        verifiedBy: String,
      },
    ],

    certifications: [
      {
        title: String,
        issuer: String,
        issueDate: String,
        credentialUrl: String,
        status: { type: String, default: 'VERIFIED' },
      },
    ],

    experience: [
      {
        title: String,
        company: String,
        duration: String,
        description: String,
      },
    ],

    resumeUrl: { type: String, default: '' },
    githubUrl: { type: String, default: '' },
    linkedinUrl: { type: String, default: '' },
    portfolioSlug: { type: String, unique: true, sparse: true },

    readinessScore: { type: Number, default: 45 },
    readinessTier: { type: String, default: 'Developing' },
    profileCompleteness: { type: Number, default: 60 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('StudentProfile', studentProfileSchema);
module.exports.VERIFICATION_LEVELS = VERIFICATION_LEVELS;
