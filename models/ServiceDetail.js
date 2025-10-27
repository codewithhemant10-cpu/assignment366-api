import mongoose from "mongoose";
import slugify from "slugify";

const ServiceDetailSchema = new mongoose.Schema(
  {
    subCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ServiceSubCategory",
      required: true
    },
    slug: { type: String, unique: true, sparse: true },

    heroSection: {
      title: String,
      description: String,
      image: String,
    },

    titleDescriptionSections: [
      {
        title: String,
        descriptions: [String],
      },
    ],

    developmentProcess: {
      title: String,
      cards: [
        {
          title: String,
          description: String,
          icon: String,
          listItems: [String],
          duration: String,
        },
      ],

    },

    developmentProcessTitle: { type: String },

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

    // ✅ FIXED: Changed to match your frontend structure
    pricingSection: {
      title: { type: String },
      plans: [
        {
          planName: { type: String },
          price: { type: String },
          duration: { type: String },
          features: [{ type: String }],
        }
      ],
    },
  },
  { timestamps: true }
);

// Auto-generate slug before saving
ServiceDetailSchema.pre("save", async function (next) {
  if (!this.slug && this.subCategory) {
    const sub = await mongoose.model("ServiceSubCategory").findById(this.subCategory);
    if (sub && sub.slug) {
      this.slug = `${sub.slug}-${Date.now()}`;
    } else {
      this.slug = `detail-${Date.now()}`;
    }
  }
  next();
});

export default mongoose.model("ServiceDetail", ServiceDetailSchema);