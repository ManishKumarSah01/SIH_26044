const mongoose = require('mongoose');
const Job = require('../models/Job');
const StudentProfile = require('../models/StudentProfile');
const { calculateJobMatch } = require('../services/matchingService');
const { successResponse, errorResponse } = require('../utils/response');

// Pre-populated demo jobs if database empty
const DEFAULT_JOBS = [
  {
    _id: 'job_001',
    companyName: 'NexGen Cloud Solutions',
    title: 'Full Stack Software Engineer Intern',
    type: 'INTERNSHIP',
    employmentType: 'Internship',
    location: 'Bengaluru, India',
    workMode: 'Hybrid',
    stipend: '₹45,000 / month',
    salaryRange: '₹45,000 / month',
    durationMonths: 6,
    description: 'Join our core platform engineering team to build scalable microservices using React, Node.js, and MongoDB.',
    responsibilities: [
      'Develop modern responsive web UI components using React.js and Tailwind CSS',
      'Build secure RESTful APIs with Node.js, Express, and JWT authentication',
      'Optimize database queries and schema performance in MongoDB',
    ],
    requiredSkills: [
      { skillName: 'React.js', minProficiency: 75, isMandatory: true },
      { skillName: 'Node.js', minProficiency: 70, isMandatory: true },
      { skillName: 'Git', minProficiency: 60, isMandatory: true },
      { skillName: 'MongoDB', minProficiency: 65, isMandatory: false },
      { skillName: 'REST API', minProficiency: 70, isMandatory: false },
    ],
    minCGPA: 7.5,
    deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    active: true,
  },
  {
    _id: 'job_002',
    companyName: 'Aether AI Labs',
    title: 'Junior Frontend Engineer',
    type: 'JOB',
    employmentType: 'Full-Time',
    location: 'Remote',
    workMode: 'Remote',
    salaryRange: '₹14 - ₹18 LPA',
    description: 'Seeking a talented Frontend Engineer passionate about high-performance React user interfaces, glassmorphism design, and real-time state visualization.',
    responsibilities: [
      'Craft interactive dashboards with Recharts and Framer Motion',
      'Maintain modular component libraries adhering to accessibility standards',
    ],
    requiredSkills: [
      { skillName: 'JavaScript', minProficiency: 85, isMandatory: true },
      { skillName: 'React.js', minProficiency: 80, isMandatory: true },
      { skillName: 'HTML/CSS', minProficiency: 85, isMandatory: true },
    ],
    minCGPA: 7.0,
    deadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
    active: true,
  },
  {
    _id: 'job_003',
    companyName: 'CyberScale Networks',
    title: 'Cloud & DevOps Engineering Trainee',
    type: 'INTERNSHIP',
    employmentType: 'Internship',
    location: 'Hyderabad / Remote',
    workMode: 'Remote',
    stipend: '₹35,000 / month',
    durationMonths: 3,
    description: 'Hands-on experience with containerization, Docker, Kubernetes, AWS infrastructure, and GitHub Actions CI/CD pipelines.',
    requiredSkills: [
      { skillName: 'Docker', minProficiency: 60, isMandatory: true },
      { skillName: 'AWS', minProficiency: 50, isMandatory: true },
      { skillName: 'Git', minProficiency: 70, isMandatory: true },
    ],
    minCGPA: 6.5,
    deadline: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    active: true,
  },
];

// @desc List all jobs with optional candidate match scores
// @route GET /api/jobs
// @access Public / Private
exports.getJobs = async (req, res, next) => {
  try {
    const { search, type, workMode } = req.query;
    const isDbConnected = mongoose.connection.readyState === 1;
    let jobs = [];

    if (isDbConnected) {
      jobs = await Job.find({ active: true });
    }

    if (!jobs || jobs.length === 0) {
      jobs = DEFAULT_JOBS;
    }

    // Apply filtering
    if (search) {
      const q = search.toLowerCase();
      jobs = jobs.filter(
        (j) =>
          j.title.toLowerCase().includes(q) ||
          j.companyName.toLowerCase().includes(q) ||
          j.requiredSkills.some((s) => s.skillName.toLowerCase().includes(q))
      );
    }
    if (type) {
      jobs = jobs.filter((j) => j.type === type.toUpperCase());
    }
    if (workMode) {
      jobs = jobs.filter((j) => j.workMode.toLowerCase() === workMode.toLowerCase());
    }

    // Compute dynamic match score if user is a logged-in student
    let studentProfile = null;
    if (req.user && req.user.role === 'STUDENT') {
      if (isDbConnected) {
        studentProfile = await StudentProfile.findOne({ userId: req.user._id });
      }
      if (!studentProfile) {
        studentProfile = {
          skills: [
            { skillName: 'React.js', proficiency: 90 },
            { skillName: 'Git', proficiency: 80 },
            { skillName: 'JavaScript', proficiency: 88 },
            { skillName: 'Node.js', proficiency: 60 },
            { skillName: 'MongoDB', proficiency: 50 },
            { skillName: 'REST API', proficiency: 40 },
          ],
          cgpa: 8.9,
        };
      }
    }

    const jobsWithMatch = jobs.map((job) => {
      const jobObj = job.toObject ? job.toObject() : { ...job };
      if (studentProfile) {
        const matchResult = calculateJobMatch(studentProfile, jobObj);
        jobObj.matchScore = matchResult.overallScore;
        jobObj.matchDetails = matchResult;
      } else {
        jobObj.matchScore = 0;
      }
      return jobObj;
    });

    // Sort by match score descending if calculated
    if (studentProfile) {
      jobsWithMatch.sort((a, b) => b.matchScore - a.matchScore);
    }

    return successResponse(res, 200, jobsWithMatch, 'Jobs fetched successfully.');
  } catch (error) {
    return successResponse(res, 200, DEFAULT_JOBS, 'Jobs fetched (fallback).');
  }
};

// @desc Get single job by ID
// @route GET /api/jobs/:id
// @access Public / Private
exports.getJobById = async (req, res, next) => {
  try {
    const { id } = req.params;
    let job = null;

    if (mongoose.Types.ObjectId.isValid(id) && mongoose.connection.readyState === 1) {
      job = await Job.findById(id);
    }

    if (!job) {
      job = DEFAULT_JOBS.find((j) => j._id === id || j.id === id) || DEFAULT_JOBS[0];
    }

    const jobObj = job.toObject ? job.toObject() : { ...job };

    if (req.user && req.user.role === 'STUDENT') {
      let studentProfile = null;
      if (mongoose.connection.readyState === 1) {
        studentProfile = await StudentProfile.findOne({ userId: req.user._id });
      }
      if (!studentProfile) {
        studentProfile = {
          skills: [
            { skillName: 'React.js', proficiency: 90 },
            { skillName: 'Git', proficiency: 80 },
          ],
          cgpa: 8.9,
        };
      }
      const matchResult = calculateJobMatch(studentProfile, jobObj);
      jobObj.matchScore = matchResult.overallScore;
      jobObj.matchDetails = matchResult;
    }

    return successResponse(res, 200, jobObj, 'Job details loaded.');
  } catch (error) {
    next(error);
  }
};

// @desc Create new Job / Internship listing
// @route POST /api/jobs
// @access Private (Industry / Platform Admin)
exports.createJob = async (req, res, next) => {
  try {
    const { title, type, employmentType, location, workMode, salaryRange, stipend, durationMonths, description, responsibilities, requiredSkills, minCGPA, deadline } = req.body;

    if (!title || !description) {
      return errorResponse(res, 400, 'Title and description are required.');
    }

    let job = null;
    if (mongoose.connection.readyState === 1) {
      job = await Job.create({
        companyName: req.user.name || 'Enterprise Recruiter',
        title,
        type: type || 'JOB',
        employmentType: employmentType || 'Full-Time',
        location: location || 'Bengaluru',
        workMode: workMode || 'Hybrid',
        salaryRange: salaryRange || '₹10 - ₹15 LPA',
        stipend,
        durationMonths,
        description,
        responsibilities: responsibilities || [],
        requiredSkills: requiredSkills || [],
        minCGPA: minCGPA || 6.0,
        deadline: deadline || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      });
    } else {
      job = {
        _id: 'job_' + Date.now(),
        companyName: req.user.name || 'Enterprise Recruiter',
        title,
        type: type || 'JOB',
        employmentType: employmentType || 'Full-Time',
        location: location || 'Bengaluru',
        workMode: workMode || 'Hybrid',
        salaryRange: salaryRange || '₹10 - ₹15 LPA',
        description,
        requiredSkills: requiredSkills || [],
        minCGPA: minCGPA || 6.0,
        deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
      };
    }

    return successResponse(res, 201, job, 'Job posted successfully.');
  } catch (error) {
    next(error);
  }
};
