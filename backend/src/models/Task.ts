import mongoose, { Schema, Document } from "mongoose"

export interface ITask extends Document {
  title: string
  desc: string
  tags: string[]
  createdAt: Date
}

const TaskSchema: Schema = new Schema({
  title: { type: String, required: true },
  desc: { type: String, required: true },
  tags: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },
})

export default mongoose.model<ITask>("Task", TaskSchema)
