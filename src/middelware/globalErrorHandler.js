

export default (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const cause =
    (err.errors && Array.isArray(err.errors) && err.errors[0]?.message) ||
    err.developerMessage ||
    err.message ||
    "Unknown error";

  const response = {
    success: false,
    statusCode,
    errorMessage: "Invalid_request",
    cause
  };

  res.status(statusCode).json(response);
};
