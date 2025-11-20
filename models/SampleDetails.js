import mongoose from "mongoose";
import slugify from "slugify";

const SampledetailsSchema = new mongoose.Schema(
  {
    // Reference to Sample model
    sampleItemId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sample",
      required: true,
    },

    SampledetailsDetails: {
      university: { type: String, default: "" },
      topic: { type: String, default: "" },
      subject: { type: String, default: "" },
      pageCount: { type: Number, default: 1 },
    },

    titleDescriptionSections1: [
      { title: { type: String }, descriptions: [{ type: String }] },
    ],

    features: {
      title: { type: String },
      points: [{ heading: { type: String }, description: { type: String } }],
    },

    titleDescriptionSections2: [
      { title: { type: String }, descriptions: [{ type: String }] },
    ],

    lockedSections: {
      titleDescriptionSections1: [
        { title: { type: String }, descriptions: [{ type: String }] },
      ],
      features: {
        title: { type: String },
        points: [{ heading: { type: String }, description: { type: String } }],
      },
      titleDescriptionSections2: [
        { title: { type: String }, descriptions: [{ type: String }] },
      ],
    },

    isPublished: { type: Boolean, default: false },

    // ✅ Use the Sample item's slug
    slug: { type: String, unique: true, required: true },
  },
  { timestamps: true }
);

// Auto-fill slug from Sample item before saving
SampledetailsSchema.pre("save", async function (next) {
  if (!this.slug && this.sampleItemId) {
    const Sample = mongoose.model("Sample");
    const sample = await Sample.findById(this.sampleItemId);

    if (sample && sample.items.length > 0) {
      // You need to pick which item in sample.items you want
      const item = sample.items[0]; // for example, first item
      this.slug = item.slug;
    }
  }
  next();
});

export default mongoose.model("Sampledetails", SampledetailsSchema);
