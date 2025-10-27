import express from "express";
import multer from "multer";
import { verifyAdmin } from "../middleware/authMiddleware.js";
import {
  getBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";

const router = express.Router();

// Multer setup for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// ---------- Public Route ----------
router.get("/", getBlogs);

// ---------- Admin Routes ----------
router.post("/", verifyAdmin, upload.single("image"), createBlog);
router.put("/:id", verifyAdmin, upload.single("image"), updateBlog);
router.delete("/:id", verifyAdmin, deleteBlog);

export default router;
