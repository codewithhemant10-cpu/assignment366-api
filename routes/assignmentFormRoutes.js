import express from "express";
import multer from "multer";
import {
  createAssignment,
  getAllAssignments,
  deleteAssignment,
} from "../controllers/assignmentFormController.js";

const router = express.Router();

// Multer setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

// Routes
router.post("/", upload.single("file"), createAssignment);
router.get("/", getAllAssignments);
router.delete("/:id", deleteAssignment);

export default router;
