import mongoose from "mongoose";
import slugify from "slugify";

const itemSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true },
    link: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
  },
  { _id: true }
);

const sampleSchema = new mongoose.Schema(
  {
    alphabet: { type: String, required: true, trim: true, uppercase: true },
    subtitle: { type: String, trim: true, default: "" },
    items: [itemSchema],
  },
  { timestamps: true }
);

// Auto-generate slug for each item before saving
sampleSchema.pre("save", function (next) {
  if (this.items && this.items.length > 0) {
    this.items = this.items.map((item) => {
      if (!item.slug) {
        item.slug = slugify(item.text, { lower: true, strict: true });
      }
      return item;
    });
  }
  next();
});

export default mongoose.model("Sample", sampleSchema);
