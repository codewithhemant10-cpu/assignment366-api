import express from "express";
import {
  createIndustryCategory,
  getIndustryCategories,
  updateIndustryCategory,
  deleteIndustryCategory,
  createIndustryDetail,
  getAllIndustryDetails,
  getIndustryDetailBySlug,
  updateIndustryDetail,
  deleteIndustryDetail,
} from "../controllers/industryController.js";

import { verifyAdmin } from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// -------------------- ADMIN ROUTES --------------------

// Industry Categories
router.post("/category", verifyAdmin, upload.single("image"), createIndustryCategory);
router.put("/category/:id", verifyAdmin, upload.single("image"), updateIndustryCategory);
router.delete("/category/:id", verifyAdmin, deleteIndustryCategory);

// Industry Details
router.post("/detail", verifyAdmin, upload.any(), createIndustryDetail);
router.put("/detail/:id", verifyAdmin, upload.any(), updateIndustryDetail);
router.delete("/detail/:id", verifyAdmin, deleteIndustryDetail);

// -------------------- PUBLIC ROUTES --------------------

// Get all categories and details
router.get("/categories", getIndustryCategories);
router.get("/details", getAllIndustryDetails);
router.get("/detail/:slug", getIndustryDetailBySlug);

export default router;
