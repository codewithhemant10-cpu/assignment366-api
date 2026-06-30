// import express from "express";
// import {
//   createBlog,
//   getBlogs,
//   getBlogBySlug,
//   updateBlog,
//   deleteBlog,
// } from "../controllers/blogController.js";
// import createUploader from "../middleware/uploadMiddleware.js";

// const router = express.Router();

// const upload = createUploader("blogs");

// // Both POST + PUT match SAME fields
// router.post(
//   "/",
//   upload.fields([
//     { name: "mainImage", maxCount: 1 },
//     { name: "sectionImage", maxCount: 1 },
//     { name: "commentImage_0" },
//     { name: "commentImage_1" },
//     { name: "commentImage_2" },
//     { name: "commentImage_3" },
//   ]),
//   createBlog
// );

// router.put(
//   "/:id",
//   upload.fields([
//     { name: "mainImage", maxCount: 1 },
//     { name: "sectionImage", maxCount: 1 },
//     { name: "commentImage_0" },
//     { name: "commentImage_1" },
//     { name: "commentImage_2" },
//     { name: "commentImage_3" },
//   ]),
//   updateBlog
// );

// router.get("/", getBlogs);
// router.get("/:slug", getBlogBySlug);
// router.delete("/:id", deleteBlog);

// export default router;



import express from "express";
import {
  createBlog,
  getBlogs,
  getBlogBySlug,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";
import createUploader from "../middleware/uploadMiddleware.js";

const router = express.Router();

const upload = createUploader("blogs");

// Both POST + PUT match SAME fields
router.post(
  "/",
  upload.fields([
    { name: "mainImage", maxCount: 1 },
    { name: "sectionImage", maxCount: 1 },
    { name: "commentImage_0" },
    { name: "commentImage_1" },
    { name: "commentImage_2" },
    { name: "commentImage_3" },
  ]),
  createBlog
);

router.put(
  "/:id",
  upload.fields([
    { name: "mainImage", maxCount: 1 },
    { name: "sectionImage", maxCount: 1 },
    { name: "commentImage_0" },
    { name: "commentImage_1" },
    { name: "commentImage_2" },
    { name: "commentImage_3" },
  ]),
  updateBlog
);

router.get("/", getBlogs);
router.get("/:slug", getBlogBySlug);
router.delete("/:id", deleteBlog);

export default router;