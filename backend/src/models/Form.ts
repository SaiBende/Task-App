// backend/models/Form.ts
import mongoose from "mongoose";

const FieldSchema = new mongoose.Schema({
  id: { type: String, required: true },
  label: { type: String, required: true },
  type: { type: String, required: true }, // text, textarea, date, dropdown
  required: { type: Boolean, default: false },
  options: { type: [String], default: [] } // only for dropdown
});

const FormSchema = new mongoose.Schema({
  title: { type: String, required: true },
  fields: { type: [FieldSchema], required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Form", FormSchema);
