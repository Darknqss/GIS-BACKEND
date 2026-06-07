const { errorResponse } = require('../utils/response');

const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  return errorResponse(
    res, 
    err.message || 'Internal Server Error', 
    process.env.NODE_ENV === 'production' ? null : err.stack, 
    statusCode
  );
};

module.exports = { errorHandler };
