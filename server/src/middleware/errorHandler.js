// Runs when no route matched the request.
const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Route not found: ${req.method} ${req.originalUrl}`));
};

// Central error handler: every error ends up here and gets a consistent
// JSON shape: { success: false, message, errors? }
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  // Mongoose validation failed (e.g. missing title, negative amount)
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) =>
      // A wrong data type (e.g. amount: "abc") gets a friendlier message
      e.name === 'CastError' ? `${e.path} must be a valid ${e.kind.toLowerCase()}` : e.message
    );
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors,
    });
  }

  // Mongoose could not cast a value (e.g. amount: "abc", or a bad ObjectId)
  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: `Invalid value for "${err.path}"`,
    });
  }

  // Malformed JSON body
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Request body contains invalid JSON',
    });
  }

  // Anything else: use the status already set (e.g. 404) or fall back to 500
  const status = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  if (status === 500) console.error(err);

  res.status(status).json({
    success: false,
    message: status === 500 ? 'Internal server error' : err.message,
  });
};

module.exports = { notFound, errorHandler };
