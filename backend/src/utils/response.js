exports.successResponse = (res, message, data = {}, statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

exports.errorResponse = (res, message, error = null, statusCode = 500) => {
  const response = {
    success: false,
    message
  };
  if (error) {
    response.error = error;
  }
  return res.status(statusCode).json(response);
};
