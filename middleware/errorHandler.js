
 function globalErrorHandler(err, req, res, next) {
  // default
  const statusCode = err.statusCode || 500;
  const response = {
    message: err.message || "Internal Server Error",
  };

  // Mongoose
  if (err.name === "CastError") {
    response.message = `Invalid ${err.path}: ${err.value}`;
    return res.status(400).json(response);
  }

  // Mongoose
  if (err.name === "ValidationError") {
    response.message = "Validation failed";
    response.errors = Object.fromEntries(
      Object.entries(err.errors).map(([k, v]) => [k, v.message])
    );
    return res.status(400).json(response);
  }

  // Duplicate key error
  if (err.code && err.code === 11000) {
    response.message = "Duplicate key error";
    response.duplicate = err.keyValue;
    return res.status(409).json(response);
  }

  // Custom error
  if (err.details) response.details = err.details;
  return res.status(statusCode).json(response);
}

export {globalErrorHandler}