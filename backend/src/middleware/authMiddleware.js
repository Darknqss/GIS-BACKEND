const jwt = require('jsonwebtoken');
const { errorResponse } = require('../utils/response');

const protect = async (req, res, next) => {
  let token;
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  if (!token) {
    return errorResponse(res, 'Not authorized, no token provided', 'Missing authentication token', 401);
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return errorResponse(res, 'Not authorized, token failed', error.message, 401);
  }
};

module.exports = { protect };
