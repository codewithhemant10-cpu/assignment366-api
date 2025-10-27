import express from "express";
import {
  getTestimonials,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
} from "../controllers/testimonialController.js";
import multer from "multer";
import { verifyAdmin } from "../middleware/authMiddleware.js"; // admin auth middleware

const router = express.Router();

// Multer config for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// ---------- Public Route ----------
router.get("/", getTestimonials); // anyone can view testimonials

// ---------- Admin Routes ----------
router.post("/", verifyAdmin, upload.single("avatar"), createTestimonial);
router.put("/:id", verifyAdmin, upload.single("avatar"), updateTestimonial);
router.delete("/:id", verifyAdmin, deleteTestimonial);

export default router;
