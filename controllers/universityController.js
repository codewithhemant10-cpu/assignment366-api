import University from "../models/University.js";
import cloudinary from "../utils/cloudinary.js";
import fs from "fs";

// ✅ Create University
export const createUniversity = async (req, res) => {
  try {
    const { name } = req.body;

    // Upload image to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "universities",
    });

    // remove temp file
    fs.unlinkSync(req.file.path);

    const newUniversity = await University.create({
      name,
      image: { url: result.secure_url, public_id: result.public_id },
    });

    res.status(201).json({ success: true, university: newUniversity });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Get All Universities
export const getUniversities = async (req, res) => {
  try {
    const universities = await University.find().sort({ createdAt: -1 });
    res.json({ success: true, universities });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Get Single University
export const getUniversityById = async (req, res) => {
  try {
    const university = await University.findById(req.params.id);
    if (!university) return res.status(404).json({ message: "Not found" });
    res.json({ success: true, university });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Update University (with optional new image)
export const updateUniversity = async (req, res) => {
  try {
    const { name } = req.body;
    const university = await University.findById(req.params.id);
    if (!university) return res.status(404).json({ message: "Not found" });

    // if new image uploaded
    if (req.file) {
      await cloudinary.uploader.destroy(university.image.public_id);
      const result = await cloudinary.uploader.upload(req.file.path, {
        folder: "universities",
      });
      fs.unlinkSync(req.file.path);
      university.image = { url: result.secure_url, public_id: result.public_id };
    }

    if (name) university.name = name;

    await university.save();
    res.json({ success: true, university });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ✅ Delete University
export const deleteUniversity = async (req, res) => {
  try {
    const university = await University.findById(req.params.id);
    if (!university) return res.status(404).json({ message: "Not found" });

    // Delete image from Cloudinary
    await cloudinary.uploader.destroy(university.image.public_id);

    await university.deleteOne();

    res.json({ success: true, message: "University deleted successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
