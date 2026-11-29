import express from "express";
import { askAI } from "../ai.js";

const router = express.Router();

router.post("/chat", async (req, res) => {

  try {

    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    const answer = await askAI(message);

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