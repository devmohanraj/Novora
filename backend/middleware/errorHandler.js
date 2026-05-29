const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  // Log error to console for development troubleshooting
  console.error('API Error: ', err);

  // Mongoose Bad ObjectId (Cast Error)
  if (err.name === 'CastError') {
    const message = `Resource not found with id of ${err.value}`;
    error = { status: 404, message };
  }

  // Mongoose Duplicate Key (Duplicate entry error)
  if (err.code === 11000) {
    const message = 'Duplicate field value entered (e.g. Email already exists)';
    error = { status: 400, message };
  }

  // Mongoose Validation Error (Required fields or size validations failed)
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((val) => val.message).join(', ');
    error = { status: 400, message };
  }

  // Return standard response format
  res.status(error.status || 500).json({
    success: false,
    message: error.message || 'Internal Server Error',
    stack: process.env.NODE_ENV === 'production' ? null : err.stack,
  });
};

module.exports = errorHandler;
