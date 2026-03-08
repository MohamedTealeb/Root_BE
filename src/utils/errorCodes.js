export const ERROR_CODES = {
  VALIDATION_ERROR: {
    code: "VALIDATION_ERROR",
    message: "Invalid input provided",
    developerMessage: "Validation error",
    statusCode: 422
  },
  NOT_FOUND: {
    code: "NOT_FOUND",
    message: "Resource not found",
    developerMessage: "Not Found",
    statusCode: 404
  },
  AUTH_MISSING_CREDENTIALS: {
    code: "AUTH_MISSING_CREDENTIALS",
    message: "Request failed",
    developerMessage: "Email and password are required",
    statusCode: 400
  },
  AUTH_INVALID_CREDENTIALS: {
    code: "AUTH_INVALID_CREDENTIALS",
    message: "Request failed",
    developerMessage: "Invalid email or password",
    statusCode: 401
  },
  AUTH_UNAUTHORIZED: {
    code: "AUTH_UNAUTHORIZED",
    message: "Request failed",
    developerMessage: "Unauthorized",
    statusCode: 401
  },
  AUTH_SIGNUP_REQUIRED_FIELDS: {
    code: "AUTH_SIGNUP_REQUIRED_FIELDS",
    message: "Request failed",
    developerMessage: "Name, email and password are required",
    statusCode: 400
  },
  AUTH_EMAIL_IN_USE: {
    code: "AUTH_EMAIL_IN_USE",
    message: "Request failed",
    developerMessage: "Email already in use",
    statusCode: 409
  },
  INTERNAL_SERVER_ERROR: {
    code: "INTERNAL_SERVER_ERROR",
    message: "Request failed",
    developerMessage: "Internal server error",
    statusCode: 500
  }
};

