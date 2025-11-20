import mongoose from "mongoose";

const blogSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    author: { type: String, default: "Admin" },
    date: { type: String, default: () => new Date().toLocaleDateString() },

    mainImage: { type: String, required: true },
    sectionImage: { type: String },

    content: [{ type: String }],
    points: [{ type: String }],
    sectionTitle: { type: String },

    comments: [
      {
        name: String,
        image: String,
        text: String,
      },
    ],

    tags: [{ type: String }],
    sidebarTags: [{ type: String }],


    slug: { type: String, unique: true, lowercase: true, trim: true },
  },
  { timestamps: true }
);

export default mongoose.model("Blog", blogSchema);
