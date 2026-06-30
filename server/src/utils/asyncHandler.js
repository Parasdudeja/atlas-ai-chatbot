/**
 * Wraps an async Express route/controller handler so that rejected
 * promises are forwarded to Express's error-handling middleware
 * instead of crashing the process or hanging the request.
 *
 * @param {(req: import('express').Request, res: import('express').Response, next: import('express').NextFunction) => Promise<unknown>} fn
 */
export function asyncHandler(fn) {
  return function wrappedHandler(req, res, next) {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
