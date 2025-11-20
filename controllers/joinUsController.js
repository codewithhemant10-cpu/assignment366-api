import JoinUs from "../models/JoinUsForm.js";
import fs from "fs";
import path from "path";

// Create new entry
export const createJoinUs = async (req, res) => {
  try {
    const { name, email, number, message } = req.body;
    const cv = req.file ? req.file.filename : null;

    const newJoinUs = new JoinUs({
      name,
      email,
      number,
      message,
      cv,
    });

    await newJoinUs.save();
    res.status(201).json({ message: "Application submitted successfully!" });
  } catch (error) {
    console.error("Error creating JoinUs:", error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

// Get all
export const getAllJoinUs = async (req, res) => {
  try {
    const entries = await JoinUs.find().sort({ createdAt: -1 });
    res.json(entries);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch applications" });
  }
};

// Delete one
export const deleteJoinUs = async (req, res) => {
  try {
    const { id } = req.params;
    const entry = await JoinUs.findById(id);

    if (!entry) return res.status(404).json({ message: "Record not found" });

    // delete CV file if exists
    if (entry.cv) {
      const filePath = path.join("uploads", entry.cv);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    await JoinUs.findByIdAndDelete(id);
    res.json({ message: "Application deleted successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete application" });
  }
};
