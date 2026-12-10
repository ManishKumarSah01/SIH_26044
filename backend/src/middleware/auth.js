const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const { errorResponse } = require('../utils/response');

// Resolve user from Bearer JWT token (returns null if missing or invalid)
const resolveUserFromRequest = async (req) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer')) {
    return null;
  }

  const token = authHeader.split(' ')[1];
  if (!token) {
    return null;
  }

  const decoded = jwt.verify(token, process.env.JWT_SECRET || 'skillbridge_super_secret_jwt_key_2026_sih');
  const isDbConnected = mongoose.connection.readyState === 1;
  let user = null;

  if (isDbConnected && mongoose.Types.ObjectId.isValid(decoded.id)) {
    user = await User.findById(decoded.id);
  }

  if (!user) {
    // Memory fallback token verification
    user = {
      _id: decoded.id || 'usr_student_01',
      name: decoded.name || 'Manish',
      email: decoded.email || 'student@demo.com',
      role: decoded.role || 'STUDENT',
    };
  }

  return user;
};

// Verify Bearer JWT Token
const protect = async (req, res, next) => {
  if (!req.headers.authorization || !req.headers.authorization.startsWith('Bearer')) {
    return errorResponse(res, 401, 'Not authorized to access this route. Missing token.');
  }

  try {
    const user = await resolveUserFromRequest(req);
    if (!user) {
      return errorResponse(res, 401, 'Not authorized to access this route. Missing token.');
    }
    req.user = user;
    next();
  } catch (error) {
    return errorResponse(res, 401, 'Token validation failed. Token invalid or expired.');
  }
};

// Optional Bearer JWT verification for public endpoints that enrich responses for logged-in users
const optionalProtect = async (req, res, next) => {
  try {
    const user = await resolveUserFromRequest(req);
    if (user) {
      req.user = user;
    }
  } catch (error) {
    // Ignore invalid/expired optional tokens and continue as anonymous
  }
  next();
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
  optionalProtect,
  authorize,
};
