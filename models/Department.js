import mongoose from "mongoose";

const titleDescription = new mongoose.Schema({
  title: { type: String, required: true },
  description: [{ type: String, required: true }],
});

const services = new mongoose.Schema({
  title: { type: String, required: true },
  description: [{ type: String, required: true }],
});

const missionVision = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  image: { type: String }, // Cloudinary URL
});

// ⭐ Subcategory Schema (ONLY 3 sections)
const subcategorySchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },

  titleDescription: [titleDescription],
  services: [services],
  missionVision: [missionVision],
});

const departmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },

    subcategories: [subcategorySchema],
  },
  { timestamps: true }
);

export default mongoose.model("Department", departmentSchema);
