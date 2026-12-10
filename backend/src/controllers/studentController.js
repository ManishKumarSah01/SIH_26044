const mongoose = require('mongoose');
const StudentProfile = require('../models/StudentProfile');
const User = require('../models/User');
const { calculateReadiness } = require('../services/readinessService');
const { analyzeSkillGap } = require('../services/skillGapService');
const { successResponse, errorResponse } = require('../utils/response');

const DEFAULT_STUDENT_PROFILE = {
  college: 'Sagar Institute of Research & Technology - Excellence (SIRTE), Bhopal',
  branch: 'Computer Science & Engineering',
  year: '3rd Year',
  cgpa: 8.9,
  careerGoal: 'Full Stack Software Engineer',
  portfolioSlug: 'manish-demo',
  skills: [
    { skillName: 'React.js', category: 'FRAMEWORK', proficiency: 90, verificationLevel: 'PROJECT_VERIFIED' },
    { skillName: 'Git', category: 'TOOLS', proficiency: 80, verificationLevel: 'ASSESSMENT_VERIFIED' },
    { skillName: 'JavaScript', category: 'LANGUAGE', proficiency: 88, verificationLevel: 'ASSESSMENT_VERIFIED' },
    { skillName: 'Node.js', category: 'FRAMEWORK', proficiency: 60, verificationLevel: 'SELF_DECLARED' },
    { skillName: 'MongoDB', category: 'DATABASE', proficiency: 50, verificationLevel: 'SELF_DECLARED' },
    { skillName: 'REST API', category: 'TECHNICAL', proficiency: 40, verificationLevel: 'SELF_DECLARED' },
  ],
  softSkills: [
    { name: 'Problem Solving', rating: 90 },
    { name: 'Team Collaboration', rating: 85 },
  ],
  projects: [
    {
      title: 'SkillBridge Micro-SaaS Platform',
      description: 'Full stack AI-powered skill mapping and placement matching portal with deterministic candidate ranking.',
      techStack: ['React.js', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
      liveUrl: 'https://skillbridge-demo.vercel.app',
      repoUrl: 'https://github.com/demo/skillbridge',
      verified: true,
    },
  ],
  readinessScore: 68,
  readinessTier: 'Job Ready',
  profileCompleteness: 85,
};

/**
 * Fetch student profile from MongoDB when connected, or fall back to DEFAULT_STUDENT_PROFILE.
 */
const getStudentProfileOrFallback = async (userId) => {
  if (mongoose.connection.readyState === 1 && userId && mongoose.Types.ObjectId.isValid(userId)) {
    const profile = await StudentProfile.findOne({ userId });
    if (profile) return profile;
  }
  return DEFAULT_STUDENT_PROFILE;
};

exports.DEFAULT_STUDENT_PROFILE = DEFAULT_STUDENT_PROFILE;
exports.getStudentProfileOrFallback = getStudentProfileOrFallback;

// @desc Get current student profile
// @route GET /api/students/profile
// @access Private (Student)
exports.getProfile = async (req, res, next) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    let profile = null;

    if (isDbConnected) {
      profile = await StudentProfile.findOne({ userId: req.user._id });
      if (!profile) {
        profile = await StudentProfile.create({
          userId: req.user._id,
          ...DEFAULT_STUDENT_PROFILE,
        });
      }
      const readiness = calculateReadiness(profile);
      profile.readinessScore = readiness.score;
      profile.readinessTier = readiness.tier;
      await profile.save();
    } else {
      profile = DEFAULT_STUDENT_PROFILE;
    }

    return successResponse(res, 200, profile, 'Student profile fetched successfully.');
  } catch (error) {
    return successResponse(res, 200, DEFAULT_STUDENT_PROFILE, 'Student profile fetched (fallback).');
  }
};

// @desc Update student profile
// @route PUT /api/students/profile
// @access Private (Student)
exports.updateProfile = async (req, res, next) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    let profile = null;

    if (isDbConnected) {
      profile = await StudentProfile.findOne({ userId: req.user._id });
      if (!profile) {
        profile = new StudentProfile({ userId: req.user._id });
      }

      const { college, branch, year, cgpa, careerGoal, preferredRoles, preferredLocation, preferredWorkMode, resumeUrl, githubUrl, linkedinUrl } = req.body;

      if (college) profile.college = college;
      if (branch) profile.branch = branch;
      if (year) profile.year = year;
      if (cgpa) profile.cgpa = parseFloat(cgpa);
      if (careerGoal) profile.careerGoal = careerGoal;
      if (preferredRoles) profile.preferredRoles = preferredRoles;
      if (preferredLocation) profile.preferredLocation = preferredLocation;
      if (preferredWorkMode) profile.preferredWorkMode = preferredWorkMode;
      if (resumeUrl !== undefined) profile.resumeUrl = resumeUrl;
      if (githubUrl !== undefined) profile.githubUrl = githubUrl;
      if (linkedinUrl !== undefined) profile.linkedinUrl = linkedinUrl;

      const readiness = calculateReadiness(profile);
      profile.readinessScore = readiness.score;
      profile.readinessTier = readiness.tier;

      await profile.save();
    } else {
      profile = { ...DEFAULT_STUDENT_PROFILE, ...req.body };
    }

    return successResponse(res, 200, profile, 'Student profile updated successfully.');
  } catch (error) {
    next(error);
  }
};

// @desc Add or update student skill
// @route POST /api/students/skills
// @access Private (Student)
exports.addSkill = async (req, res, next) => {
  try {
    const { skillName, category, proficiency } = req.body;
    if (!skillName) {
      return errorResponse(res, 400, 'Skill name is required.');
    }

    const isDbConnected = mongoose.connection.readyState === 1;
    let profile = null;

    if (isDbConnected) {
      profile = await StudentProfile.findOne({ userId: req.user._id });
      if (!profile) {
        profile = await StudentProfile.create({ userId: req.user._id });
      }

      const existingIndex = profile.skills.findIndex(
        (s) => s.skillName.toLowerCase() === skillName.toLowerCase()
      );

      if (existingIndex > -1) {
        profile.skills[existingIndex].proficiency = proficiency || profile.skills[existingIndex].proficiency;
        if (category) profile.skills[existingIndex].category = category;
      } else {
        profile.skills.push({
          skillName,
          category: category || 'TECHNICAL',
          proficiency: proficiency || 50,
          verificationLevel: 'SELF_DECLARED',
        });
      }

      const readiness = calculateReadiness(profile);
      profile.readinessScore = readiness.score;
      profile.readinessTier = readiness.tier;

      await profile.save();
      return successResponse(res, 200, profile.skills, 'Skill saved successfully.');
    } else {
      const skills = [
        ...DEFAULT_STUDENT_PROFILE.skills,
        { skillName, category: category || 'TECHNICAL', proficiency: proficiency || 50, verificationLevel: 'SELF_DECLARED' },
      ];
      return successResponse(res, 200, skills, 'Skill saved (memory mode).');
    }
  } catch (error) {
    next(error);
  }
};

// @desc Get Student Readiness and Skill Gap Breakdown
// @route GET /api/students/readiness
// @access Private (Student / Faculty / Admin)
exports.getReadiness = async (req, res, next) => {
  try {
    const profile = await getStudentProfileOrFallback(req.user._id);

    const readiness = calculateReadiness(profile);
    const skillGap = analyzeSkillGap(profile, profile?.careerGoal || 'Full Stack Software Engineer');

    return successResponse(
      res,
      200,
      {
        readiness,
        skillGap,
      },
      'Readiness analytics computed.'
    );
  } catch (error) {
    next(error);
  }
};
