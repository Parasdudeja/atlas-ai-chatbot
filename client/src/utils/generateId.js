/**
 * Generates a reasonably unique id for conversations and messages.
 * Uses crypto.randomUUID when available, with a fallback for older
 * browsers/environments.
 */
export function generateId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}
