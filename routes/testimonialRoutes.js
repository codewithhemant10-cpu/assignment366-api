import express from "express";
import {
  createTestimonial,
  getTestimonials,
  deleteTestimonial,
  updateTestimonial,
} from "../controllers/testimonialController.js";

const router = express.Router();

router.post("/", createTestimonial);
router.get("/", getTestimonials);
router.delete("/:id", deleteTestimonial);
router.put("/:id", updateTestimonial); // ✅ edit route

export default router;
