import { logger } from "../utils/logger.js";
import { env } from "../config/env.js";
import { ApiError } from "../utils/ApiError.js";

/**
 * Catches any error forwarded via next(err) and responds with a
 * consistent, client-friendly JSON shape. Must be registered last.
 */
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  const isApiError = err instanceof ApiError;
  const statusCode = isApiError ? err.statusCode : 500;
  const code = isApiError ? err.code : "INTERNAL_ERROR";
  const message = isApiError
    ? err.message
    : "An unexpected error occurred. Please try again.";

  if (statusCode >= 500) {
    logger.error(`${req.method} ${req.originalUrl} -> ${statusCode}`, {
      message: err.message,
      stack: env.isProduction ? undefined : err.stack,
    });
  } else {
    logger.warn(`${req.method} ${req.originalUrl} -> ${statusCode}`, {
      message: err.message,
    });
  }

  res.status(statusCode).json({
    success: false,
    error: {
      code,
      message,
    },
  });
}

/**
 * Handles requests to routes that don't exist.
 */
export function notFoundHandler(req, res) {
  res.status(404).json({
    success: false,
    error: {
      code: "NOT_FOUND",
      message: `Route ${req.method} ${req.originalUrl} does not exist.`,
    },
  });
}
