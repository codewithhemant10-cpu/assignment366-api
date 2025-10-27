import Testimonial from "../models/Testimonial.js";
import fs from "fs";
import path from "path";

// Get all testimonials
export const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find().sort({ createdAt: -1 });
    res.json(testimonials);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create testimonial
export const createTestimonial = async (req, res) => {
  try {
    const { title, description, name, position, company, stars } = req.body;
    let avatar = null;
    if (req.file) avatar = req.file.filename;

    const newTestimonial = new Testimonial({
      title,
      description,
      name,
      position,
      company,
      stars,
      avatar,
    });
    await newTestimonial.save();
    res.status(201).json(newTestimonial);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update testimonial
export const updateTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const testimonial = await Testimonial.findById(id);
    if (!testimonial) return res.status(404).json({ message: "Not found" });

    const { title, description, name, position, company, stars } = req.body;
    testimonial.title = title;
    testimonial.description = description;
    testimonial.name = name;
    testimonial.position = position;
    testimonial.company = company;
    testimonial.stars = stars;

    if (req.file) {
      // Delete old image
      if (testimonial.avatar) {
        fs.unlinkSync(path.join("uploads", testimonial.avatar));
      }
      testimonial.avatar = req.file.filename;
    }

    await testimonial.save();
    res.json(testimonial);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete testimonial
export const deleteTestimonial = async (req, res) => {
  try {
    const { id } = req.params;
    const testimonial = await Testimonial.findById(id);
    if (!testimonial) return res.status(404).json({ message: "Not found" });

    if (testimonial.avatar) {
      fs.unlinkSync(path.join("uploads", testimonial.avatar));
    }

    await testimonial.deleteOne();
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
