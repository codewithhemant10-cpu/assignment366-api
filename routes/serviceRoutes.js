import express from "express";
import {
  createService,
  getAllServices,
  getAllServicesAdmin,
  getServiceBySlug,
  updateService,
  deleteService,
  updateServiceStatus,
} from "../controllers/serviceController.js";

import { verifyAdmin } from "../middleware/authMiddleware.js";
import createUploader from "../middleware/uploadMiddleware.js";

const upload = createUploader("services");
const router = express.Router();

// -------------------------------
// ⭐ PUBLIC ROUTES
// -------------------------------
router.get("/", getAllServices);

// -------------------------------
// ⭐ ADMIN ROUTES
// -------------------------------
router.get("/admin/all", verifyAdmin, getAllServicesAdmin);

// Create service (with Cloudinary icon)
router.post("/", verifyAdmin, upload.single("icon"), createService);

// Update service
router.put("/:id", verifyAdmin, upload.single("icon"), updateService);

// Delete service
router.delete("/:id", verifyAdmin, deleteService);

// Update Status
router.put("/status/:id", verifyAdmin, updateServiceStatus);

// -------------------------------
// ⭐ DYNAMIC ROUTE (KEEP LAST)
// -------------------------------
router.get("/:slug", getServiceBySlug);

export default router;
