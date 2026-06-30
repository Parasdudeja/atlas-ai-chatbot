import { generateChatReply } from "../services/geminiService.js";
import { asyncHandler } from "../utils/asyncHandler.js";

/**
 * POST /api/chat
 * Body: { message: string, history: { role, content }[] }
 * Response: { success: true, data: { reply: string } }
 */
export const sendMessage = asyncHandler(async (req, res) => {
  const { message, history } = req.body;

  const reply = await generateChatReply(message, history);

  res.status(200).json({
    success: true,
    data: { reply },
  });
});
