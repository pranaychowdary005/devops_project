const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      if (!req.user) return res.status(401).json({ message: 'User not found' });
      next();
    } else {
      return res.status(401).json({ message: 'Not authorized, no token' });
    }
  } catch (err) {
    return res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

const recruiterOnly = (req, res, next) => {
  if (req.user && req.user.role === 'recruiter') return next();
  res.status(403).json({ message: 'Recruiters only' });
};

const studentOnly = (req, res, next) => {
  if (req.user && req.user.role === 'student') return next();
  res.status(403).json({ message: 'Students only' });
};

module.exports = { protect, recruiterOnly, studentOnly };