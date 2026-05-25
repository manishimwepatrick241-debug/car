// middleware/auth.js
// This middleware checks if the user has a valid JWT token
// It runs BEFORE any protected route handler

const jwt = require('jsonwebtoken');

// Verify that the request has a valid token
const verifyToken = (req, res, next) => {
  // Token is sent in the Authorization header as: "Bearer <token>"
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // get the token part

  if (!token) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  try {
    // Verify the token using our secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach user info to the request
    next(); // move to the next function (the actual route)
  } catch (error) {
    return res.status(403).json({ message: 'Invalid or expired token.' });
  }
};

// Only allow admins to access certain routes
const verifyAdmin = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admins only.' });
    }
    next();
  });
};

module.exports = { verifyToken, verifyAdmin };
