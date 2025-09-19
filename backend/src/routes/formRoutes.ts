// backend/routes/formRoutes.ts
import express from "express";
import Form from "../models/Form";
import FormResponse from "../models/FormResponse";

const router = express.Router();

// ✅ Create new form schema
router.post("/create", async (req, res) => {
  try {
    const { title, fields } = req.body;
    const form = await Form.create({ title, fields });
    res.status(201).json({ success: true, data: form });
  } catch (err) {
    res.status(500).json({ success: false, error: err });
  }
});

// ✅ Get all responses
router.get("/responses", async (req, res) => {
  try {
    const responses = await FormResponse.find().sort({ submittedAt: -1 });
    res.json({ success: true, data: responses });
  } catch (err) {
    res.status(500).json({ success: false, error: err });
  }
});

// ✅ Get form schema by ID
router.get("/:id", async (req, res) => {
  try {
    const form = await Form.findById(req.params.id);
    if (!form) {
      return res.status(404).json({ success: false, message: "Form not found" });
    }
    res.json({ success: true, data: form });
  } catch (err) {
    res.status(500).json({ success: false, error: err });
  }
});

// ✅ Save form response
router.post("/submit", async (req, res) => {
  try {
    const { formId, answers, submittedAt } = req.body;
    const response = await FormResponse.create({ formId, answers, submittedAt });
    res.status(201).json({ success: true, data: response });
  } catch (err) {
    res.status(500).json({ success: false, error: err });
  }
});



export default router;
