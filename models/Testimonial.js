import mongoose from "mongoose";

const TestimonialSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    avatar: { type: String }, // image filename
    name: { type: String, required: true },
    position: { type: String, required: true },
    company: { type: String },
    stars: { type: Number, default: 5 } // 1-5 rating
  },
  { timestamps: true }
);

export default mongoose.model("Testimonial", TestimonialSchema);
