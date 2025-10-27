import mongoose from "mongoose";
import slugify from "slugify";

const IndustryCategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    image: { type: String, required: true }, // ✅ Industry image (for hover/click UI)
    slug: { type: String, unique: true },
  },
  { timestamps: true }
);

// ✅ Auto-generate slug from name
IndustryCategorySchema.pre("save", function (next) {
  if (!this.slug && this.name) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

export default mongoose.model("IndustryCategory", IndustryCategorySchema);
