import { GoogleGenerativeAI } from "@google/generative-ai";
import { env } from "../config/env.js";
import { ApiError } from "../utils/ApiError.js";
import { logger } from "../utils/logger.js";

const SYSTEM_PROMPT = `You are Atlas, a helpful, friendly AI assistant embedded in a college
capstone chatbot project. Answer clearly and concisely. When sharing code,
use fenced markdown code blocks with the correct language tag. If you are
unsure of something, say so honestly rather than guessing.`;

const REQUEST_TIMEOUT_MS = 20_000;
const MAX_RETRIES = 1;

let genAI = null;

/**
 * Lazily instantiates the GoogleGenerativeAI client so the app can still
 * boot (and report a clear error) even if the API key is missing until
 * the first chat request comes in.
 */
function getClient() {
  if (!env.geminiApiKey) {
    throw ApiError.internal(
      "The server is missing a Gemini API key. Set GEMINI_API_KEY in server/.env.",
      "MISSING_API_KEY"
    );
  }
  if (!genAI) {
    genAI = new GoogleGenerativeAI(env.geminiApiKey);
  }
  return genAI;
}

/**
 * Converts our simple { role, content }[] history into the Gemini SDK's
 * expected { role, parts }[] shape. Gemini uses "model" instead of
 * "assistant" for AI turns.
 */
function toGeminiHistory(history) {
  return history.map((entry) => ({
    role: entry.role === "assistant" ? "model" : "user",
    parts: [{ text: entry.content }],
  }));
}

function withTimeout(promise, ms) {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error("TIMEOUT")), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timeoutId));
}

function isTransientError(error) {
  const message = String(error?.message ?? "").toLowerCase();
  return (
    message.includes("timeout") ||
    message.includes("fetch failed") ||
    message.includes("network") ||
    message.includes("503") ||
    message.includes("overloaded") ||
    message.includes("rate") ||
    message.includes("429")
  );
}

function translateGeminiError(error) {
  const message = String(error?.message ?? "");

  if (message === "TIMEOUT") {
    return ApiError.timeout(
      "The AI took too long to respond. Please try again."
    );
  }
  if (message.includes("API key not valid") || message.includes("API_KEY_INVALID")) {
    return ApiError.unauthorized(
      "The configured Gemini API key is invalid. Check server/.env.",
      "INVALID_API_KEY"
    );
  }
  if (message.includes("429") || message.toLowerCase().includes("rate")) {
    return ApiError.tooManyRequests(
      "The AI service is rate-limited right now. Please wait a moment and try again."
    );
  }
  if (message.toLowerCase().includes("network") || message.toLowerCase().includes("fetch failed")) {
    return ApiError.badGateway(
      "Could not reach the AI service. Check your network connection and try again."
    );
  }
  return ApiError.badGateway(
    "The AI service returned an unexpected error. Please try again shortly."
  );
}

/**
 * Sends a message (with prior conversation history) to Gemini and returns
 * the model's reply text. Retries once on transient failures (timeouts,
 * network blips, 429/503s) before giving up.
 *
 * @param {string} message
 * @param {{ role: 'user' | 'assistant', content: string }[]} history
 * @returns {Promise<string>}
 */
export async function generateChatReply(message, history = []) {
  const client = getClient();
  const model = client.getGenerativeModel({
    model: env.geminiModel,
    systemInstruction: SYSTEM_PROMPT,
  });

  let lastError;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      const chat = model.startChat({ history: toGeminiHistory(history) });
      const result = await withTimeout(chat.sendMessage(message), REQUEST_TIMEOUT_MS);
      const text = result.response.text();

      if (!text || !text.trim()) {
        throw ApiError.badGateway("The AI returned an empty response.");
      }

      return text.trim();
    } catch (error) {
      lastError = error;

      if (error instanceof ApiError) {
        throw error;
      }

      const shouldRetry = attempt < MAX_RETRIES && isTransientError(error);
      logger.warn(
        `Gemini request failed (attempt ${attempt + 1}/${MAX_RETRIES + 1})`,
        { message: error?.message }
      );

      if (!shouldRetry) {
        break;
      }
    }
  }

  throw translateGeminiError(lastError);
}
