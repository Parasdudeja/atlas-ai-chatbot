import { ApiError } from "../utils/ApiError.js";

const MAX_MESSAGE_LENGTH = 4000;
const MAX_HISTORY_ITEMS = 50;

/**
 * Validates the body of POST /api/chat requests before it reaches the
 * controller. Keeps validation logic out of the controller/service layers.
 */
export function validateChatRequest(req, _res, next) {
  const { message, history } = req.body ?? {};

  if (typeof message !== "string" || message.trim().length === 0) {
    return next(ApiError.badRequest("Message cannot be empty.", "EMPTY_INPUT"));
  }

  if (message.length > MAX_MESSAGE_LENGTH) {
    return next(
      ApiError.badRequest(
        `Message exceeds the maximum length of ${MAX_MESSAGE_LENGTH} characters.`,
        "MESSAGE_TOO_LONG"
      )
    );
  }

  if (history !== undefined) {
    if (!Array.isArray(history)) {
      return next(ApiError.badRequest("History must be an array.", "INVALID_HISTORY"));
    }
    if (history.length > MAX_HISTORY_ITEMS) {
      return next(
        ApiError.badRequest(
          `History cannot exceed ${MAX_HISTORY_ITEMS} messages.`,
          "HISTORY_TOO_LONG"
        )
      );
    }
    const hasInvalidEntry = history.some(
      (entry) =>
        !entry ||
        typeof entry.content !== "string" ||
        !["user", "assistant"].includes(entry.role)
    );
    if (hasInvalidEntry) {
      return next(
        ApiError.badRequest(
          "Each history entry must have a role of 'user' or 'assistant' and string content.",
          "INVALID_HISTORY"
        )
      );
    }
  }

  req.body.message = message.trim();
  req.body.history = history ?? [];
  next();
}
