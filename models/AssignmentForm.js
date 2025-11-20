import mongoose from "mongoose";

const assignmentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    whatsapp: { type: String, required: true },
    email: { type: String, required: true },
    dueDate: { type: String },
    message: { type: String },
    file: { type: String }, // filename of uploaded file
  },
  { timestamps: true }
);

export default mongoose.model("Assignment", assignmentSchema);
