import express from "express";
import {
  getSamples,
  getSampleById,
  getSampleBySlug,
  createSample,
  updateSample,
  deleteSample,
} from "../controllers/sampleController.js";

const router = express.Router();

// 🔹 Get All Samples
router.get("/", getSamples);

// 🔥 Slug route should come BEFORE ID route
router.get("/item/:slug", getSampleBySlug);

// 🔹 Get Sample by ID
router.get("/:id", getSampleById);

// 🔹 Create Sample
router.post("/", createSample);

// 🔹 Update Sample by ID
router.put("/:id", updateSample);

// 🔹 Delete Sample by ID
router.delete("/:id", deleteSample);

export default router;
