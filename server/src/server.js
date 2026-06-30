import express from "express";
import cors from "cors";
import rateLimit from "express-rate-limit";

import { env, assertCriticalEnv } from "./config/env.js";
import { logger } from "./utils/logger.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import chatRoutes from "./routes/chatRoutes.js";
import healthRoutes from "./routes/healthRoutes.js";

assertCriticalEnv();

const app = express();

const allowedOrigins = env.clientOrigin.split(",").map((origin) => origin.trim());

app.use(
  cors({
    origin: allowedOrigins,
    methods: ["GET", "POST"],
  })
);
app.use(express.json({ limit: "1mb" }));

// Basic protection against abuse on the AI endpoint, which is the most
// expensive route in the app.
const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: "RATE_LIMITED",
      message: "Too many messages sent. Please slow down and try again shortly.",
    },
  },
});

app.use("/api", healthRoutes);
app.use("/api", chatLimiter, chatRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(env.port, () => {
  logger.info(`Server listening on http://localhost:${env.port}`);
});
