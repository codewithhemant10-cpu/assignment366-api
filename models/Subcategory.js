import mongoose from "mongoose";

const subcategorySchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String },
  department: { type: mongoose.Schema.Types.ObjectId, ref: "Department", required: true },
});

const Subcategory = mongoose.model("Subcategory", subcategorySchema);

export default Subcategory;
