import express from "express";
import {
  getTeamMembers,
  createTeamMember,
  updateTeamMember,
  deleteTeamMember,
} from "../controllers/teamController.js";
import multer from "multer";
import { verifyAdmin } from "../middleware/authMiddleware.js"; 

const router = express.Router();

// Multer config for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// Public route
router.get("/", getTeamMembers);

// Admin routes
router.post("/", verifyAdmin, upload.single("image"), createTeamMember);
router.put("/:id", verifyAdmin, upload.single("image"), updateTeamMember);
router.delete("/:id", verifyAdmin, deleteTeamMember);

export default router;
