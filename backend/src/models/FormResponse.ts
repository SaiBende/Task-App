// backend/models/FormResponse.ts
import mongoose from "mongoose";

const AnswerSchema = new mongoose.Schema({
  label: String,
  value: String,
});

const FormResponseSchema = new mongoose.Schema({
  formId: { type: mongoose.Schema.Types.ObjectId, ref: "Form", required: true },
  answers: [AnswerSchema],
  submittedAt: { type: Date, default: Date.now },
});

export default mongoose.model("FormResponse", FormResponseSchema);
