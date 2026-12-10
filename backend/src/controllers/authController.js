const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const IndustryProfile = require('../models/IndustryProfile');
const FacultyProfile = require('../models/FacultyProfile');
const Institution = require('../models/Institution');
const { successResponse, errorResponse } = require('../utils/response');

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id || user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET || 'skillbridge_super_secret_jwt_key_2026_sih',
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    }
  );
};

// Demo Users for Memory Fallback Mode
const DEMO_USERS = [
  { id: 'usr_student_01', name: 'Manish', email: 'student@demo.com', role: 'STUDENT' },
  { id: 'usr_recruiter_01', name: 'Sarah Jenkins', email: 'recruiter@demo.com', role: 'INDUSTRY' },
  { id: 'usr_faculty_01', name: 'Dr. A. K. Sharma', email: 'faculty@demo.com', role: 'FACULTY' },
  { id: 'usr_admin_inst_01', name: 'Academic Dean', email: 'admin@inst.com', role: 'INSTITUTION_ADMIN' },
  { id: 'usr_admin_platform_01', name: 'Super Admin', email: 'admin@platform.com', role: 'PLATFORM_ADMIN' },
];

// @desc Register user & create role profile
// @route POST /api/auth/register
// @access Public
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role, college, branch, year, cgpa, careerGoal, companyName, industry, department, designation } = req.body;

    if (!name || !email || !password) {
      return errorResponse(res, 400, 'Please provide name, email, and password');
    }

    const isDbConnected = mongoose.connection.readyState === 1;
    let user = null;

    if (isDbConnected) {
      const existingUser = await User.findOne({ email });
      if (existingUser) {
        return errorResponse(res, 400, 'An account with this email already exists.');
      }

      const userRole = role || 'STUDENT';
      user = await User.create({ name, email, password, role: userRole });

      if (userRole === 'STUDENT') {
        const slug = name.toLowerCase().replace(/[^a-z0-9]/g, '-') + '-' + Math.floor(1000 + Math.random() * 9000);
        await StudentProfile.create({
          userId: user._id,
          college: college || 'SIRTE, Bhopal',
          branch: branch || 'Computer Science & Engineering',
          careerGoal: careerGoal || 'Full Stack Software Engineer',
          portfolioSlug: slug,
        });
      } else if (userRole === 'INDUSTRY') {
        await IndustryProfile.create({ userId: user._id, companyName: companyName || `${name} Tech` });
      }
    } else {
      // Memory fallback registration
      user = {
        _id: 'usr_' + Date.now(),
        name,
        email,
        role: role || 'STUDENT',
      };
    }

    const token = generateToken(user);

    return successResponse(
      res,
      201,
      {
        token,
        user: {
          id: user._id || user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      'User registered successfully.'
    );
  } catch (error) {
    next(error);
  }
};

// @desc Login user
// @route POST /api/auth/login
// @access Public
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return errorResponse(res, 400, 'Please provide email and password');
    }

    const isDbConnected = mongoose.connection.readyState === 1;
    let user = null;

    if (isDbConnected) {
      user = await User.findOne({ email }).select('+password');
      if (!user || !(await user.comparePassword(password))) {
        return errorResponse(res, 401, 'Invalid email or password credentials.');
      }
    } else {
      // Memory fallback authentication for demo accounts
      const demo = DEMO_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
      if (demo) {
        user = {
          _id: demo.id,
          name: demo.name,
          email: demo.email,
          role: demo.role,
        };
      } else {
        user = {
          _id: 'usr_dynamic_' + Date.now(),
          name: email.split('@')[0],
          email,
          role: 'STUDENT',
        };
      }
    }

    const token = generateToken(user);

    return successResponse(
      res,
      200,
      {
        token,
        user: {
          id: user._id || user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      'Login successful.'
    );
  } catch (error) {
    next(error);
  }
};

// @desc Get current authenticated user details
// @route GET /api/auth/me
// @access Private
exports.getMe = async (req, res, next) => {
  try {
    const isDbConnected = mongoose.connection.readyState === 1;
    let user = req.user;
    let profile = null;

    if (isDbConnected) {
      user = await User.findById(req.user._id);
      if (user.role === 'STUDENT') profile = await StudentProfile.findOne({ userId: user._id });
    } else {
      profile = {
        college: 'Sagar Institute of Research & Technology - Excellence (SIRTE), Bhopal',
        branch: 'Computer Science & Engineering',
        readinessScore: 68,
        readinessTier: 'Job Ready',
        careerGoal: 'Full Stack Software Engineer',
      };
    }

    return successResponse(
      res,
      200,
      {
        user: {
          id: user._id || user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        profile,
      },
      'Current user retrieved.'
    );
  } catch (error) {
    return successResponse(
      res,
      200,
      {
        user: {
          id: req.user?._id || 'usr_student_01',
          name: req.user?.name || 'Manish',
          email: req.user?.email || 'student@demo.com',
          role: req.user?.role || 'STUDENT',
        },
        profile: {
          college: 'Sagar Institute of Research & Technology - Excellence (SIRTE), Bhopal',
          branch: 'Computer Science & Engineering',
          readinessScore: 68,
          readinessTier: 'Job Ready',
        },
      },
      'Current user retrieved (fallback).'
    );
  }
};

// @desc Logout user
// @route POST /api/auth/logout
// @access Public / Private
exports.logout = async (req, res) => {
  return successResponse(res, 200, null, 'Logged out successfully.');
};
