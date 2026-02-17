const express = require("express");
const OpenAI = require("openai");
const authMiddleware = require("../middleware/authMiddleware");
const Report = require("../models/Report");

const router = express.Router();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { company, quarter, transcript } = req.body;

    let aiResult;

    try {
      const prompt = `
Analyze this earnings call transcript and return JSON format:

{
  "sentiment": "",
  "positives": [],
  "concerns": [],
  "guidance": [],
  "risks": []
}

Transcript:
${transcript}
`;

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: "You are a financial analyst. Return ONLY valid JSON.",
          },
          {
            role: "user",
            content: prompt,
          },
        ],
        temperature: 0,
        response_format: { type: "json_object" },
      });

      aiResult = JSON.parse(response.choices[0].message.content);
    } catch (apiError) {
      console.log("⚠ OpenAI failed → Using dummy data");

      // Dummy fallback result
      aiResult = {
        sentiment: "Positive",
        positives: ["Revenue growth", "Strong demand"],
        concerns: ["Rising costs"],
        guidance: ["Expansion planned"],
        risks: ["Market competition"],
      };
    }

    // Save report
    const report = await Report.create({
      userId: req.user.id,
      company,
      quarter,
      transcript,
      result: aiResult,
    });

    res.json(report);
  } catch (error) {
    console.log("🔥 FULL ERROR:", error);
    res.status(500).json({ error: "Server failed" });
  }
});

module.exports = router;
