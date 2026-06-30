/**
 * Structured, operational error type. Throwing an ApiError anywhere in the
 * request lifecycle lets the central error handler respond with a
 * consistent shape and the correct HTTP status code.
 */
export class ApiError extends Error {
  /**
   * @param {number} statusCode
   * @param {string} message
   * @param {string} [code] Machine-readable error code for the client.
   */
  constructor(statusCode, message, code = "INTERNAL_ERROR") {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = true;
    Error.captureStackTrace?.(this, ApiError);
  }

  static badRequest(message, code = "BAD_REQUEST") {
    return new ApiError(400, message, code);
  }

  static unauthorized(message = "Unauthorized", code = "UNAUTHORIZED") {
    return new ApiError(401, message, code);
  }

  static notFound(message = "Resource not found", code = "NOT_FOUND") {
    return new ApiError(404, message, code);
  }

  static tooManyRequests(message = "Too many requests", code = "RATE_LIMITED") {
    return new ApiError(429, message, code);
  }

  static internal(message = "Something went wrong", code = "INTERNAL_ERROR") {
    return new ApiError(500, message, code);
  }

  static badGateway(message = "Upstream service error", code = "BAD_GATEWAY") {
    return new ApiError(502, message, code);
  }

  static timeout(message = "Request timed out", code = "TIMEOUT") {
    return new ApiError(504, message, code);
  }
}
