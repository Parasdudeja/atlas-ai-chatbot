import { Router } from "express";
import { sendMessage } from "../controllers/chatController.js";
import { validateChatRequest } from "../middleware/validateRequest.js";

const router = Router();

router.post("/chat", validateChatRequest, sendMessage);

export default router;
