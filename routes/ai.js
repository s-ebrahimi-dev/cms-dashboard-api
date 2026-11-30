import express from "express";
import { askAI } from "../ai.js";

const router = express.Router();

router.post("/chat", async (req, res) => {

  try {

    const { messages } = req.body;

    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: "Messages are required",
      });
    }
    const answer = await askAI(messages);

    res.json({
      answer
    });

  } catch (error) {

  console.error("AI ERROR:", error);

  res.status(500).json({
    error: error.message || "AI request failed"
  });

  }

});

export default router;