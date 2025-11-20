import express from "express";
import multer from "multer";
import {
  createUniversity,
  getUniversities,
  getUniversityById,
  updateUniversity,
  deleteUniversity,
} from "../controllers/universityController.js";

const router = express.Router();

// temporary upload folder
const upload = multer({ dest: "uploads/" });

// Routes
router.post("/", upload.single("image"), createUniversity);
router.get("/", getUniversities);
router.get("/:id", getUniversityById);
router.put("/:id", upload.single("image"), updateUniversity);
router.delete("/:id", deleteUniversity);

export default router;
