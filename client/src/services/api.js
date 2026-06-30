const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

/**
 * Thin error type so UI code can distinguish API errors from
 * programming errors and read a stable `code` field.
 */
export class ApiRequestError extends Error {
  constructor(message, code, status) {
    super(message);
    this.name = "ApiRequestError";
    this.code = code;
    this.status = status;
  }
}

/**
 * Sends a chat message plus prior history to the backend and returns the
 * assistant's reply text.
 *
 * @param {string} message
 * @param {{ role: 'user' | 'assistant', content: string }[]} history
 * @returns {Promise<string>}
 */
export async function sendChatMessage(message, history) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, history }),
    });
  } catch {
    throw new ApiRequestError(
      "Could not reach the server. Check your connection and that the backend is running.",
      "NETWORK_ERROR",
      0
    );
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new ApiRequestError("Received an invalid response from the server.", "PARSE_ERROR", response.status);
  }

  if (!response.ok || !payload.success) {
    const code = payload?.error?.code ?? "UNKNOWN_ERROR";
    const message_ = payload?.error?.message ?? "Something went wrong. Please try again.";
    throw new ApiRequestError(message_, code, response.status);
  }

  return payload.data.reply;
}
