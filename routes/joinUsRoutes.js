import express from "express";
import multer from "multer";
import {
  createJoinUs,
  getAllJoinUs,
  deleteJoinUs,
} from "../controllers/joinUsController.js";

const router = express.Router();

// file upload config
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});
const upload = multer({ storage });

// routes
router.post("/", upload.single("cv"), createJoinUs);
router.get("/", getAllJoinUs);
router.delete("/:id", deleteJoinUs);

export default router;
