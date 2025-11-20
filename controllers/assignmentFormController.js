import Assignment from "../models/AssignmentForm.js";
import path from "path";
import fs from "fs";

// ✅ Create new assignment
export const createAssignment = async (req, res) => {
  try {
    const { name, whatsapp, email, dueDate, message } = req.body;
    const file = req.file ? req.file.filename : null;

    const newAssignment = new Assignment({
      name,
      whatsapp,
      email,
      dueDate,
      message,
      file,
    });

    await newAssignment.save();
    res.status(201).json({ message: "Assignment submitted successfully!" });
  } catch (error) {
    console.error("Error creating assignment:", error);
    res.status(500).json({ message: "Server error. Try again later." });
  }
};

// ✅ Get all assignments
export const getAllAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.find().sort({ createdAt: -1 });
    res.json(assignments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch assignments" });
  }
};

// ✅ Delete assignment by ID (and remove uploaded file)
export const deleteAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findById(req.params.id);
    if (!assignment) {
      return res.status(404).json({ message: "Assignment not found" });
    }

    // Delete file from uploads folder (if exists)
    if (assignment.file) {
      const filePath = path.join("uploads", assignment.file);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await Assignment.findByIdAndDelete(req.params.id);
    res.json({ message: "Assignment deleted successfully" });
  } catch (error) {
    console.error("Error deleting assignment:", error);
    res.status(500).json({ message: "Failed to delete assignment" });
  }
};
