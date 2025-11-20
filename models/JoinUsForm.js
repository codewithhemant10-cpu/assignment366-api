import mongoose from "mongoose";

const joinUsSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    number: { type: String, required: true },
    message: { type: String },
    cv: { type: String }, // uploaded file (CV)
  },
  { timestamps: true }
);

export default mongoose.model("JoinUs", joinUsSchema);
