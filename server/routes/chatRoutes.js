
const express = require("express");
const router = express.Router();

const { getAIResponse } = require("../services/aiService");

router.post("/", (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "Please enter a valid message."
      });
    }

    if (message.length > 1000) {
      return res.status(400).json({
        error: "Please keep your message under 1000 characters."
      });
    }

    const reply = getAIResponse(message);

    return res.json({ reply });

  } catch (error) {
    console.error("Chat route error:", error.message);

    return res.status(500).json({
      error: "Something went wrong. Please try again."
    });
  }
});

module.exports = router;
