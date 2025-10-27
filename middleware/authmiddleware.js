const jwt = require('jsonwebtoken');
require('dotenv').config();

exports.authuser = (req, res, next) => {
  console.log('authuser middleware triggered');

  // Get token from cookies or Authorization header
  const token = req.cookies?.token || req.headers.authorization?.split(' ')[1];
  console.log('Token:', token);

  if (!token) {
    return res.status(400).json({ message: 'Authentication required' });
  }

  try {
    const verified = jwt.verify(token, process.env.secretkey);
    req.user = verified;
    console.log('Verified user:', req.user);
    next(); // Continue to next middleware
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.authorizeRoles = (...roles) => {
  console.log('Allowed roles:', roles);
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ message: 'Please log in' });
    }

    if (!roles.includes(req.user.usertype)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    next(); // ✅ Must be inside this function
  };
};
