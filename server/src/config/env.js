import dotenv from "dotenv";

dotenv.config();

function requireEnv(name, fallback) {
  const value = process.env[name] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

export const env = {
  port: Number(process.env.PORT) || 5000,
  geminiApiKey: process.env.GEMINI_API_KEY || "",
  geminiModel: requireEnv("GEMINI_MODEL", "gemini-1.5-flash"),
  clientOrigin: requireEnv("CLIENT_ORIGIN", "http://localhost:5173"),
  isProduction: process.env.NODE_ENV === "production",
};

export function assertCriticalEnv() {
  if (!env.geminiApiKey) {
    // eslint-disable-next-line no-console
    console.warn(
      "[config] GEMINI_API_KEY is not set. AI requests will fail until it is configured in server/.env"
    );
  }
}
