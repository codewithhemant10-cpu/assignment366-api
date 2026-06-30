// import mongoose from "mongoose";
// import slugify from "slugify";

// const serviceSchema = new mongoose.Schema(
//   {
//      department: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Department",
//       required: true,
//     },

//     subcategory: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Subcategory", // ⭐ ADD THIS REF
//       required: true,
//     },


//     title: {
//       type: String,
//       required: true,
//       trim: true,
//     },

//     slug: {
//       type: String,
//       unique: true,
//       trim: true,
//     },

//     icon: {
//       url: { type: String, required: true },
//       public_id: { type: String, required: true },
//     },

//     descriptions1: [{ type: String }],
//     learnPoints: [{ type: String }],
//     descriptions2: [{ type: String }],

//     stats: {
//       happyClients: { type: Number, default: 0 },
//       assignmentsDelivered: { type: Number, default: 0 },
//       rating: { type: Number, default: 0 },
//     },

//     status: {
//       type: String,
//       enum: ["active", "inactive"],
//       default: "active",
//     },
//   },
//   { timestamps: true }
// );

// serviceSchema.pre("save", function (next) {
//   if (this.isModified("title")) {
//     this.slug = slugify(this.title, { lower: true, strict: true });
//   }
//   next();
// });

// export default mongoose.model("Service", serviceSchema);



import mongoose from "mongoose";
import slugify from "slugify";

const serviceSchema = new mongoose.Schema(
  {
    department: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Department",
      required: true,
    },

    subcategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Subcategory",
      required: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      unique: true,
      trim: true,
    },

    icon: {
      url: { type: String, required: true },
      public_id: { type: String, required: true },
    },

    descriptions1: [{ type: String }],
    learnPoints:   [{ type: String }],
    descriptions2: [{ type: String }],

    // ⭐ FAQ section
    faqs: [
      {
        question: { type: String, required: true, trim: true },
        answer:   { type: String, required: true, trim: true },
      },
    ],

    stats: {
      happyClients:         { type: Number, default: 0 },
      assignmentsDelivered: { type: Number, default: 0 },
      rating:               { type: Number, default: 0 },
    },

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  { timestamps: true }
);

serviceSchema.pre("save", function (next) {
  if (this.isModified("title")) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

export default mongoose.model("Service", serviceSchema);