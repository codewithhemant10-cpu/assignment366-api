import express from "express";
import createUploader from "../middleware/uploadMiddleware.js";
import {
  createDissertation,
  getDissertations,
  deleteDissertation,
  updateMeetingStatus,
} from "../controllers/dissertationController.js";

const router = express.Router();
const upload = createUploader("dissertation");

// Submit enquiry (with optional meeting)
router.post("/", upload.array("files", 10), createDissertation);

// Get all enquiries
router.get("/", getDissertations);

// Update meeting status (admin use)
router.patch("/:id/meeting-status", updateMeetingStatus);

// Delete enquiry + files
router.delete("/:id", deleteDissertation);

export default router;