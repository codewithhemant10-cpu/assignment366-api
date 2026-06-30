// import express from "express";
// import dotenv from "dotenv";
// import connectDB from "./config/db.js";
// import cors from "cors";
// import path from "path";

// // Routes
// import authRoutes from "./routes/authRoutes.js";
// import serviceRoutes from "./routes/serviceRoutes.js";
// import sampleRoutes from "./routes/sampleRoutes.js";
// import contactRoutes from "./routes/contactRoutes.js";
// import assignmentFormRoutes from "./routes/assignmentFormRoutes.js";
// import joinUsRoutes from "./routes/joinUsRoutes.js";
// import reviewRoutes from "./routes/reviewRoutes.js";
// import blogRoutes from "./routes/blogRoutes.js";
// import testimonialRoutes from "./routes/testimonialRoutes.js";
// import uploadRoutes from "./routes/uploadRoutes.js"; // ✅ add this line
// import universityRoutes from "./routes/universityRoutes.js";
// import departmentRoutes from "./routes/departmentRoutes.js";
// import sampleDetailsRoutes from "./routes/sampleDetailsRoutes.js";

// dotenv.config();
// connectDB();

// const app = express();
// app.use(cors());
// app.use(express.json());

// // ✅ Static folder (for temp uploads if needed)
// app.use("/uploads", express.static(path.join(path.resolve(), "uploads")));

// // ✅ Routes
// app.get("/", (req, res) => {
//   res.send("API is running... ✅ Cloudinary connected");
// });

// app.use("/api/auth", authRoutes);
// app.use("/api/services", serviceRoutes);
// app.use("/api", departmentRoutes);
// app.use("/api/sample", sampleRoutes);
// app.use("/api/contact", contactRoutes);
// app.use("/api/assignments", assignmentFormRoutes);
// app.use("/api/joinus", joinUsRoutes);
// app.use("/api/review", reviewRoutes);
// app.use("/api/blogs", blogRoutes);
// app.use("/api/testimonials", testimonialRoutes);
// app.use("/api/upload", uploadRoutes); // ✅ Cloudinary upload route
// app.use("/api/universities", universityRoutes);
// app.use("/api/sampledetails", sampleDetailsRoutes);

// const PORT = process.env.PORT || 1000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));



import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import cors from "cors";
import path from "path";

// Routes
import authRoutes from "./routes/authRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import sampleRoutes from "./routes/sampleRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import assignmentFormRoutes from "./routes/assignmentFormRoutes.js";
import joinUsRoutes from "./routes/joinUsRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import testimonialRoutes from "./routes/testimonialRoutes.js";
import uploadRoutes from "./routes/uploadRoutes.js";
import universityRoutes from "./routes/universityRoutes.js";
import departmentRoutes from "./routes/departmentRoutes.js";
import sampleDetailsRoutes from "./routes/sampleDetailsRoutes.js";
import dissertationRoutes from "./routes/dissertationRoutes.js"; // ✅ NEW

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Static folder (uploaded files publicly accessible)
app.use("/uploads", express.static(path.join(path.resolve(), "uploads")));

// ✅ Routes
app.get("/", (req, res) => {
  res.send("API is running... ✅ Cloudinary connected");
});

app.use("/api/auth", authRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api", departmentRoutes);
app.use("/api/sample", sampleRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/assignments", assignmentFormRoutes);
app.use("/api/joinus", joinUsRoutes);
app.use("/api/review", reviewRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/testimonials", testimonialRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/universities", universityRoutes);
app.use("/api/sampledetails", sampleDetailsRoutes);
app.use("/api/dissertation", dissertationRoutes); // ✅ NEW

// ✅ Multer error handler — routes ke BAAD zaroori hai
app.use((err, req, res, next) => {
  if (err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({
      success: false,
      message: "File size 10MB se zyada nahi ho sakti.",
    });
  }
  if (err.code === "LIMIT_FILE_COUNT") {
    return res.status(400).json({
      success: false,
      message: "Maximum 10 files allowed hain.",
    });
  }
  if (err.message?.includes("allowed nahi hai")) {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
  console.error("Server Error:", err);
  return res.status(500).json({
    success: false,
    message: "Internal server error.",
    error: err.message,
  });
});

const PORT = process.env.PORT || 1000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));