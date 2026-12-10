const mongoose = require('mongoose');
const Application = require('../models/Application');
const Job = require('../models/Job');
const StudentProfile = require('../models/StudentProfile');
const User = require('../models/User');
const { calculateJobMatch } = require('../services/matchingService');
const { successResponse, errorResponse } = require('../utils/response');

// Pre-populated applications for recruiter candidate ranking demo
const DEFAULT_CANDIDATE_APPLICATIONS = [
  {
    _id: 'app_001',
    studentName: 'Manish',
    email: 'manish@student.edu',
    college: 'SIRTE, Bhopal',
    branch: 'Computer Science & Engineering',
    cgpa: 8.9,
    jobTitle: 'Full Stack Software Engineer Intern',
    companyName: 'NexGen Cloud Solutions',
    status: 'SHORTLISTED',
    matchScore: 92,
    matchDetails: {
      overallScore: 92,
      skillScore: 95,
      assessmentScore: 90,
      projectScore: 90,
      experienceScore: 80,
      matchedSkills: ['React.js', 'Node.js', 'Git', 'MongoDB', 'REST API'],
      partialSkills: [],
      missingSkills: [],
      explanation: 'Candidate matches 92% of requirements. Verified skills cover 5 of 5 required competencies with top assessment scores.',
    },
    appliedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    _id: 'app_002',
    studentName: 'Naman',
    email: 'naman@student.edu',
    college: 'SIRTE, Bhopal',
    branch: 'Information Technology',
    cgpa: 8.6,
    jobTitle: 'Full Stack Software Engineer Intern',
    companyName: 'NexGen Cloud Solutions',
    status: 'UNDER_REVIEW',
    matchScore: 88,
    matchDetails: {
      overallScore: 88,
      skillScore: 90,
      assessmentScore: 85,
      projectScore: 80,
      experienceScore: 80,
      matchedSkills: ['React.js', 'Node.js', 'Git', 'REST API'],
      partialSkills: ['MongoDB'],
      missingSkills: [],
      explanation: 'Candidate matches 88% of requirements. Strong frontend alignment with verified React and Git credentials.',
    },
    appliedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    _id: 'app_003',
    studentName: 'Pintu',
    email: 'pintu@student.edu',
    college: 'SIRTE, Bhopal',
    branch: 'Electronics Engineering',
    cgpa: 8.1,
    jobTitle: 'Full Stack Software Engineer Intern',
    companyName: 'NexGen Cloud Solutions',
    status: 'APPLIED',
    matchScore: 81,
    matchDetails: {
      overallScore: 81,
      skillScore: 80,
      assessmentScore: 75,
      projectScore: 90,
      experienceScore: 70,
      matchedSkills: ['React.js', 'Git', 'REST API'],
      partialSkills: ['Node.js'],
      missingSkills: ['MongoDB'],
      explanation: 'Candidate matches 81% of requirements. Excellent project portfolio, developing backend skills.',
    },
    appliedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    _id: 'app_004',
    studentName: 'Neeraj',
    email: 'neeraj@student.edu',
    college: 'SIRTE, Bhopal',
    branch: 'Computer Science & Engineering',
    cgpa: 8.4,
    jobTitle: 'Full Stack Software Engineer Intern',
    companyName: 'NexGen Cloud Solutions',
    status: 'APPLIED',
    matchScore: 79,
    matchDetails: {
      overallScore: 79,
      skillScore: 82,
      assessmentScore: 78,
      projectScore: 80,
      experienceScore: 70,
      matchedSkills: ['JavaScript', 'React.js', 'Git'],
      partialSkills: ['Node.js', 'MongoDB'],
      missingSkills: ['REST API'],
      explanation: 'Candidate matches 79% of requirements. Solid JavaScript and React fundamentals with growing backend proficiency.',
    },
    appliedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000),
  },
];

// @desc Submit Application for a Job / Internship
// @route POST /api/applications
// @access Private (Student)
exports.applyForJob = async (req, res, next) => {
  try {
    const { jobId } = req.body;
    if (!jobId) {
      return errorResponse(res, 400, 'jobId is required');
    }

    const isDbConnected = mongoose.connection.readyState === 1;
    let studentProfile = null;

    if (isDbConnected) {
      studentProfile = await StudentProfile.findOne({ userId: req.user._id });
    }

    if (!studentProfile) {
      studentProfile = {
        skills: [
          { skillName: 'React.js', proficiency: 90, verificationLevel: 'PROJECT_VERIFIED' },
          { skillName: 'Git', proficiency: 80, verificationLevel: 'ASSESSMENT_VERIFIED' },
          { skillName: 'JavaScript', proficiency: 88, verificationLevel: 'ASSESSMENT_VERIFIED' },
        ],
        cgpa: 8.9,
      };
    }

    let job = null;
    if (isDbConnected && mongoose.Types.ObjectId.isValid(jobId)) {
      job = await Job.findById(jobId);
    }

    if (!job) {
      job = {
        _id: jobId,
        companyName: 'NexGen Cloud Solutions',
        title: 'Full Stack Software Engineer Intern',
        requiredSkills: [
          { skillName: 'React.js', minProficiency: 75, isMandatory: true },
          { skillName: 'Node.js', minProficiency: 70, isMandatory: true },
          { skillName: 'Git', minProficiency: 60, isMandatory: true },
        ],
        minCGPA: 7.5,
      };
    }

    // Check for Duplicate Application Submission
    if (isDbConnected && mongoose.Types.ObjectId.isValid(jobId)) {
      const existingApp = await Application.findOne({
        studentId: req.user._id,
        jobId: job._id,
      });
      if (existingApp) {
        return errorResponse(res, 400, 'You have already submitted an application for this position.');
      }
    }

    // Compute deterministic match details
    const matchResult = calculateJobMatch(studentProfile, job);

    let app = null;
    if (isDbConnected && mongoose.Types.ObjectId.isValid(jobId)) {
      app = await Application.create({
        studentId: req.user._id,
        jobId: job._id,
        status: 'APPLIED',
        matchScore: matchResult.overallScore,
        matchDetails: matchResult,
      });
      if (job.applicantCount !== undefined) {
        job.applicantCount = (job.applicantCount || 0) + 1;
        await job.save();
      }
    } else {
      app = {
        _id: 'app_' + Date.now(),
        studentId: req.user._id,
        jobId,
        status: 'APPLIED',
        matchScore: matchResult.overallScore,
        matchDetails: matchResult,
        createdAt: new Date(),
      };
    }

    return successResponse(res, 201, app, 'Application submitted successfully.');
  } catch (error) {
    next(error);
  }
};

// @desc Get Applications list (For Student dashboard OR Recruiter candidate ranking)
// @route GET /api/applications
// @access Private
exports.getApplications = async (req, res, next) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;

    if (req.user.role === 'STUDENT') {
      let apps = [];
      if (isDbConnected) {
        apps = await Application.find({ studentId: req.user._id }).populate('jobId');
      }

      if (!apps || apps.length === 0) {
        apps = [
          {
            _id: 'app_demo_01',
            status: 'APPLIED',
            matchScore: 76,
            matchDetails: {
              overallScore: 76,
              matchedSkills: ['React.js', 'Git', 'JavaScript'],
              missingSkills: ['Node.js', 'MongoDB', 'REST API'],
              explanation: 'Candidate matches 76% of job requirements. High technical proficiency in frontend technologies.',
            },
            jobId: {
              title: 'Full Stack Software Engineer Intern',
              companyName: 'NexGen Cloud Solutions',
              location: 'Bengaluru, India',
              stipend: '₹45,000 / month',
            },
            createdAt: new Date(),
          },
        ];
      }
      return successResponse(res, 200, apps, 'Student applications fetched.');
    } else {
      // Recruiter candidate ranking view
      let apps = [];
      if (isDbConnected) {
        apps = await Application.find({}).populate('studentId').populate('jobId');
      }

      if (!apps || apps.length === 0) {
        apps = DEFAULT_CANDIDATE_APPLICATIONS;
      }
      // Sort candidates by matchScore descending
      apps.sort((a, b) => b.matchScore - a.matchScore);

      return successResponse(res, 200, apps, 'Recruiter candidate rankings fetched.');
    }
  } catch (error) {
    return successResponse(res, 200, DEFAULT_CANDIDATE_APPLICATIONS, 'Candidate rankings loaded (fallback).');
  }
};

// @desc Update application status (Recruiter action)
// @route PUT /api/applications/:id/status
// @access Private (Industry / Faculty / Platform Admin)
exports.updateStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status, notes, interviewDate, interviewTime, interviewLink } = req.body;
    const isDbConnected = mongoose.connection.readyState === 1;

    let app = null;
    if (isDbConnected && mongoose.Types.ObjectId.isValid(id)) {
      app = await Application.findById(id);
    }

    if (!app) {
      // Fallback update in-memory object
      const candidate = DEFAULT_CANDIDATE_APPLICATIONS.find((c) => c._id === id) || DEFAULT_CANDIDATE_APPLICATIONS[0];
      candidate.status = status || candidate.status;
      return successResponse(res, 200, candidate, `Candidate application updated to ${status}.`);
    }

    if (status) app.status = status;
    if (notes) app.notes = notes;
    if (interviewDate) {
      app.interviewSchedule = {
        date: interviewDate,
        time: interviewTime || '10:00 AM',
        link: interviewLink || 'https://meet.google.com/sih-demo-interview',
        notes: notes || 'Technical Interview Round 1',
      };
    }

    await app.save();

    return successResponse(res, 200, app, `Application status updated to ${status}.`);
  } catch (error) {
    next(error);
  }
};
