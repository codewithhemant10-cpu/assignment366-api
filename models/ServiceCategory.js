import mongoose from "mongoose";

const ServiceCategorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },

    image: {
      type: String, 
      required: false, 
    },
  },
  { timestamps: true }
);

export default mongoose.model("ServiceCategory", ServiceCategorySchema);
