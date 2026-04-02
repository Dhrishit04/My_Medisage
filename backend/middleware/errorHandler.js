/**
 * Global error handling middleware
 */
function errorHandler(err, req, res, next) {
  console.error('❌ Error:', err.message);

  // Default to 500
  let status = err.status || 500;
  let message = err.message || 'Internal Server Error';

  // Handle specific error types
  if (err.type === 'entity.parse.failed') {
    status = 400;
    message = 'Invalid JSON in request body';
  }

  res.status(status).json({
    error: message,
    status,
  });
}

/**
 * 404 handler for unmatched routes
 */
function notFoundHandler(req, res) {
  res.status(404).json({
    error: `Route ${req.method} ${req.originalUrl} not found`,
    status: 404,
  });
}

/**
 * Custom error class with status code
 */
class AppError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

module.exports = { errorHandler, notFoundHandler, AppError };
