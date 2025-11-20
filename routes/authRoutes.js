import express from "express";
import { registerUser, loginUser, getUser, deleteUser, getCurrentUser, getAllUsers } from "../controllers/authController.js";

const router = express.Router();

// Public
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected
router.get("/me", getCurrentUser);   // current logged-in user
router.get("/:id", getUser);         // get user info by ID
router.delete("/:id", deleteUser);   // delete user (admin only)

// ✅ New route to get all users
router.get("/", getAllUsers);

export default router;
