const multer = require("multer");

const errorHandler = (error, _req, res, _next) => {
  const statusCode = error.statusCode || 500;
  const defaultMessage = statusCode === 500 ? "Internal server error." : "Request failed.";

  if (error instanceof multer.MulterError) {
    res.status(400).json({
      success: false,
      message: error.message
    });
    return;
  }

  res.status(statusCode).json({
    success: false,
    message: error.message || defaultMessage
  });
};

module.exports = errorHandler;
