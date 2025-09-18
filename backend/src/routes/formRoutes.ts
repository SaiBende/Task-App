// backend/routes/formRoutes.ts
import express from "express";
import FormResponse from "../models/FormResponse"; // mongoose model

const router = express.Router();

// Save form response
router.post("/submit", async (req, res) => {
  try {
    const { formId, answers, submittedAt } = req.body;
    const response = await FormResponse.create({ formId, answers, submittedAt });
    res.status(201).json({ success: true, data: response });
  } catch (err) {
    res.status(500).json({ success: false, error: err });
  }
});

// Get latest responses
router.get("/responses", async (req, res) => {
  try {
    const responses = await FormResponse.find()
      .sort({ submittedAt: -1 })
    res.json({ success: true, data: responses });
  } catch (err) {
    res.status(500).json({ success: false, error: err });
  }
});

export default router;
