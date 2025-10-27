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
} from "../controllers/hireController.js";

import { verifyAdmin } from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// -------------------- ADMIN ROUTES --------------------
router.post("/admin/category", verifyAdmin, createCategory);
router.put("/admin/category/:id", verifyAdmin, updateCategory);
router.delete("/admin/category/:id", verifyAdmin, deleteCategory);

router.post("/admin/subcategory", verifyAdmin, createSubCategory);
router.put("/admin/subcategory/:id", verifyAdmin, updateSubCategory);
router.delete("/admin/subcategory/:id", verifyAdmin, deleteSubCategory);

router.post("/admin/detail", verifyAdmin, upload.any(), createDetail);
router.put("/admin/detail/:id", verifyAdmin, upload.any(), updateDetail);
router.delete("/admin/detail/:id", verifyAdmin, deleteDetail);

// -------------------- PUBLIC ROUTES --------------------
router.get("/categories", getCategories);
router.get("/subcategories", getSubCategories);
router.get("/details", getAllDetails);
router.get("/menu", getMenuStructure);
router.get("/detail/:slug", getDetailBySubCategorySlug);

export default router;
