import express from "express";
import multer from "multer";
import {
  createDepartment,
  getDepartments,
  updateDepartment,
  deleteDepartment,
  createSubcategory,
  updateSubcategory,
  deleteSubcategory,
  getSubcategoryDetails,
  addTitleDescription,
  addServices,
  addMissionVision,
  deleteTitleDesc,
  deleteService,
  deleteMissionVision,
} from "../controllers/departmentController.js";

const upload = multer({ dest: "uploads/" });
const router = express.Router();

// ========== DEPARTMENT ROUTES ==========
router.post("/department/create", createDepartment);
router.get("/department", getDepartments);
router.put("/department/:slug", updateDepartment);
router.delete("/department/:slug", deleteDepartment);

// ========== SUBCATEGORY ROUTES ==========
router.post("/department/:deptSlug/subcategory", createSubcategory);
router.put("/department/:deptSlug/subcategory/:subSlug", updateSubcategory);
router.delete("/department/:deptSlug/subcategory/:subSlug", deleteSubcategory);
router.get("/subcategory/details/:subSlug", getSubcategoryDetails);

// ========== TITLE/DESCRIPTION ROUTES ==========
router.post("/subcategory/:subSlug/title-description", addTitleDescription);
router.delete("/subcategory/:subSlug/title-description/:id", deleteTitleDesc);

// ========== SERVICES ROUTES ==========
router.post("/subcategory/:subSlug/services", addServices);
router.delete("/subcategory/:subSlug/services/:id", deleteService);

// ========== MISSION/VISION ROUTES (with image upload) ==========
router.post(
  "/subcategory/:subSlug/mission-vision",
  upload.single("image"),
  addMissionVision
);
router.delete("/subcategory/:subSlug/mission-vision/:id", deleteMissionVision);

export default router;