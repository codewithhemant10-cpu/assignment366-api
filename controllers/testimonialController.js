import Testimonial from "../models/Testimonial.js";

// Add testimonial
export const createTestimonial = async (req, res) => {
  try {
    const { name, gender, nationality, country, feedback } = req.body;

    const testimonial = new Testimonial({
      name,
      gender,
      nationality,
      country,
      feedback,
    });

    await testimonial.save();
    res.status(201).json({ success: true, testimonial });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all testimonials
export const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, testimonials });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Delete testimonial
export const deleteTestimonial = async (req, res) => {
  try {
    await Testimonial.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: "Deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Update testimonial
export const updateTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, gender, nationality, country, feedback } = req.body;

    const updated = await Testimonial.findByIdAndUpdate(
      id,
      { name, gender, nationality, country, feedback },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Testimonial not found" });
    }

    res.status(200).json({ success: true, testimonial: updated });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
