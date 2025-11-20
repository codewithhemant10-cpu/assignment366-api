import express from "express";
import {
  createSampleDetail,
  getAllSampleDetails,
  getSampleDetailById,
  updateSampleDetail,
  deleteSampleDetail,
  getSampleDetailBySlug
} from "../controllers/sampleDetailsController.js";

const router = express.Router();

// SLUG ROUTE FIRST
router.get("/slug/:slug", getSampleDetailBySlug);

router.post("/", createSampleDetail);
router.get("/", getAllSampleDetails);
router.get("/:id", getSampleDetailById);
router.put("/:id", updateSampleDetail);
router.delete("/:id", deleteSampleDetail);

export default router;
