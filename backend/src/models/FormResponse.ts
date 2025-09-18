// backend/models/FormResponse.ts
import mongoose from "mongoose";

const FormResponseSchema = new mongoose.Schema({
  formId: { type: String, required: true },
  answers: { type: Object, required: true },
  submittedAt: { type: Date, default: Date.now }
});

export default mongoose.model("FormResponse", FormResponseSchema);
