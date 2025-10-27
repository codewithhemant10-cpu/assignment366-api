import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";
import technologyRoutes from "./routes/technologyRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import servicesRoutes from "./routes/servicesRoutes.js";
import hireRoutes from "./routes/hireRoutes.js";
import industryRoutes from "./routes/industryRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import teamRoutes from "./routes/teamRoutes.js";
import testimonialRoutes from "./routes/testimonialRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import hireFormRoutes from "./routes/hireFormRoutes.js";
import serviceFormRoutes from "./routes/serviceFormRoutes.js";
import path from "path";

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// Static folder for uploaded images
app.use("/uploads", express.static(path.join(path.resolve(), "uploads")));

// Default route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/technologies", technologyRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/hire", hireRoutes);
app.use("/api/industry", industryRoutes);
app.use("/api/projects", projectRoutes); 
app.use("/api/team", teamRoutes); 
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/blogs", blogRoutes); 
app.use("/api/contact", contactRoutes);
app.use("/api/hireform", hireFormRoutes);
app.use("/api/serviceform", serviceFormRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
