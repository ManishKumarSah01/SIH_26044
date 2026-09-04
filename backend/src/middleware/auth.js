const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const { errorResponse } = require('../utils/response');

// Verify Bearer JWT Token
const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return errorResponse(res, 401, 'Not authorized to access this route. Missing token.');
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'skillbridge_super_secret_jwt_key_2026_sih');
    const isDbConnected = mongoose.connection.readyState === 1;
    let user = null;

    if (isDbConnected) {
      user = await User.findById(decoded.id);
    }

    if (!user) {
      // Memory fallback token verification
      user = {
        _id: decoded.id || 'usr_student_01',
        name: decoded.name || 'Rahul Verma',
        email: decoded.email || 'student@demo.com',
        role: decoded.role || 'STUDENT',
      };
    }

    req.user = user;
    next();
  } catch (error) {
    return errorResponse(res, 401, 'Token validation failed. Token invalid or expired.');
  }
};

// RBAC Role Evaluator
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return errorResponse(res, 401, 'Authentication required.');
    }
    if (!roles.includes(req.user.role)) {
      return errorResponse(
        res,
        403,
        `User role '${req.user.role}' is not authorized to access this resource. Required role: ${roles.join(', ')}`
      );
    }
    next();
  };
};

module.exports = {
  protect,
  authorize,
};
