import express from "express";
import ai from "../config/gemini.js";

const router = express.Router();

router.post("/chat", async (req, res) => {
  try {
    const message = req.body?.message;

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a valid message.",
      });
    }

    if (message.length > 4000) {
      return res.status(400).json({
        success: false,
        message: "Message must be under 4000 characters.",
      });
    }

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === "YOUR_GEMINI_API_KEY") {
      return res.status(503).json({
        success: false,
        message: "Gemini API key is not configured.",
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message.trim(),
    });

    const reply = response.text;

    if (!reply) {
      return res.status(502).json({
        success: false,
        message: "Gemini returned an empty response.",
      });
    }

    return res.status(200).json({ success: true, reply });
  } catch (error) {
    console.error("Gemini Error:", error.message);
    return res.status(500).json({
      success: false,
      message: "AI response failed. Please try again.",
    });
  }
});

export default router;
