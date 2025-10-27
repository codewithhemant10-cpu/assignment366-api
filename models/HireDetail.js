import mongoose from "mongoose";

const HireDetailSchema = new mongoose.Schema(
  {
    subCategory: { type: mongoose.Schema.Types.ObjectId, ref: "HireSubCategory", required: true },

    slug: { type: String, unique: true, sparse: true }, // sparse prevents duplicate null errors

    heroSection: {
      title: String,
      description: String,
      icon: String,
      features: [
        {
          number: String,
          title: String,
          subtitle: String,
        }
      ]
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

    // ✅ Benefits Section
    benefitsSection: {
      title: { type: String, default: "Benefits" },
      points: [String] // Array of benefit points
    },

    // ✅ Code Quality Section
    codeQualitySection: {
      title: { type: String, default: "How Our Developers Ensure Code Quality" },
      cards: [
        {
          header: String,
          points: [String] // Array of points for each card
        }
      ]
    }

  },
  { timestamps: true }
);

// ✅ Auto-generate slug before saving
HireDetailSchema.pre("save", async function (next) {
  if (!this.slug && this.subCategory) {
    const sub = await mongoose.model("HireSubCategory").findById(this.subCategory);
    if (sub && sub.slug) {
      // Use subCategory slug + timestamp for uniqueness
      this.slug = `${sub.slug}-${Date.now()}`;
    } else {
      this.slug = `detail-${Date.now()}`;
    }
  }
  next();
});

export default mongoose.model("HireDetail", HireDetailSchema);
