import mongoose from "mongoose";
import slugify from "slugify";

const TechnologyDetailSchema = new mongoose.Schema(
  {
    subCategory: { type: mongoose.Schema.Types.ObjectId, ref: "TechnologySubCategory", required: true },

    slug: { type: String, unique: true, sparse: true }, // ✅ sparse: true prevents duplicate null errors

    heroSection: {
      title: String,
      description: String,
      icon: String,
    },

    TitleDescriptionSection: {
      title: String,
      description: String,
    },

    servicesSection: {  
      title: String,
      cards: [
        {
          icon: String,
          title: String,
          description: String,
        },
      ],
    },

    whyChooseUsSection: {
      title: String,
      points: [
        {
          heading: String,
          description: String,
        },
      ],
    },
  },
  { timestamps: true } 
);

// ✅ Auto-generate slug before saving
TechnologyDetailSchema.pre("save", async function (next) {
  if (!this.slug && this.subCategory) {
    const sub = await mongoose.model("TechnologySubCategory").findById(this.subCategory);
    if (sub && sub.slug) {
      // Use subCategory slug + timestamp to ensure uniqueness
      this.slug = `${sub.slug}-${Date.now()}`;
    } else {
      // fallback slug if subCategory slug not found
      this.slug = `detail-${Date.now()}`;
    }
  }
  next();
});

export default mongoose.model("TechnologyDetail", TechnologyDetailSchema);
