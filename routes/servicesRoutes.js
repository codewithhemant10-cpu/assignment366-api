import express from "express";
import {
  createCategory,
  getCategories,
  updateCategory,
  deleteCategory,
  createSubCategory,
  getSubCategories,
  updateSubCategory,
  deleteSubCategory,
  createDetail,
  getAllDetails,
  updateDetail,
  deleteDetail,
  getDetailBySubCategorySlug,
  getMenuStructure,
} from "../controllers/servicesController.js";

import { verifyAdmin } from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// -------------------- PUBLIC ROUTES (No Auth Required) --------------------

// Get all categories/subcategories/details
router.get("/categories", getCategories);
router.get("/subcategories", getSubCategories);
router.get("/details", getAllDetails);
router.get("/menu", getMenuStructure);

// Get single service detail by slug (for frontend View button)
router.get("/detail/:slug", getDetailBySubCategorySlug);

// -------------------- ADMIN ROUTES (Auth Required) --------------------

// Categories - WITH single image upload
router.post("/category", verifyAdmin, upload.single("image"), createCategory);
router.put("/category/:id", verifyAdmin, upload.single("image"), updateCategory);
router.delete("/category/:id", verifyAdmin, deleteCategory);

// Subcategories - WITH single image upload
router.post("/subcategory", verifyAdmin, upload.single("image"), createSubCategory);
router.put("/subcategory/:id", verifyAdmin, upload.single("image"), updateSubCategory);
router.delete("/subcategory/:id", verifyAdmin, deleteSubCategory);

// Details (Service Detail) - WITH multiple file uploads
router.post("/detail", verifyAdmin, upload.any(), createDetail);
router.put("/detail/:id", verifyAdmin, upload.any(), updateDetail);
router.delete("/detail/:id", verifyAdmin, deleteDetail);

export default router;