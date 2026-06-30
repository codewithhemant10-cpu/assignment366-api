// import Blog from "../models/Blog.js";
// import slugify from "slugify";
// import cloudinary from "../utils/cloudinary.js";

// // -------------------- CREATE BLOG --------------------
// export const createBlog = async (req, res) => {
//   try {
//     const {
//       title,
//       author,
//       content,
//       sectionTitle,
//       points,
//       tags,
//       sidebarTags,
//       comments,
//     } = req.body;

//     const mainFile = req.files?.mainImage?.[0];
//     const sectionFile = req.files?.sectionImage?.[0];

//     if (!mainFile) {
//       return res.status(400).json({ message: "Main image is required" });
//     }

//     const mainUpload = await cloudinary.uploader.upload(mainFile.path, {
//       folder: "blogs",
//     });

//     let sectionUpload = null;
//     if (sectionFile) {
//       sectionUpload = await cloudinary.uploader.upload(sectionFile.path, {
//         folder: "blogs",
//       });
//     }

//     const slug = slugify(title, { lower: true, strict: true });

//     const arr = (v) => (Array.isArray(v) ? v : JSON.parse(v || "[]"));

//     // ---------------------- FIX COMMENTS ----------------------
//     let processedComments = [];
//     const parsedComments = JSON.parse(comments || "[]");

//     for (let i = 0; i < parsedComments.length; i++) {
//       let imageUrl = null;

//       if (req.files[`commentImage_${i}`]?.[0]) {
//         const upload = await cloudinary.uploader.upload(
//           req.files[`commentImage_${i}`][0].path,
//           { folder: "blogs/comments" }
//         );
//         imageUrl = upload.secure_url;
//       }

//       processedComments.push({
//         name: parsedComments[i].name,
//         text: parsedComments[i].text,
//         image: imageUrl,
//       });
//     }

//     const blog = await Blog.create({
//       title,
//       author,
//       mainImage: mainUpload.secure_url,
//       sectionImage: sectionUpload?.secure_url || null,
//       content: arr(content),
//       sectionTitle,
//       points: arr(points),
//       tags: arr(tags),
//       sidebarTags: arr(sidebarTags),
//       slug,
//       comments: processedComments,
//     });

//     res.status(201).json(blog);
//   } catch (err) {
//     console.log("Error creating blog:", err);
//     res.status(500).json({ message: "Error creating blog" });
//   }
// };


// // -------------------- GET ALL BLOGS --------------------
// export const getBlogs = async (req, res) => {
//   try {
//     const blogs = await Blog.find().sort({ createdAt: -1 });
//     res.json(blogs);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching blogs" });
//   }
// };

// // -------------------- GET SINGLE BLOG BY SLUG --------------------
// export const getBlogBySlug = async (req, res) => {
//   try {
//     const blog = await Blog.findOne({ slug: req.params.slug });
//     if (!blog) return res.status(404).json({ message: "Blog not found" });
//     res.json(blog);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching blog" });
//   }
// };

// // -------------------- UPDATE BLOG --------------------
// export const updateBlog = async (req, res) => {
//   try {
//     const blog = await Blog.findById(req.params.id);
//     if (!blog) return res.status(404).json({ message: "Blog not found" });

//     const {
//       title,
//       author,
//       content,
//       sectionTitle,
//       points,
//       tags,
//       sidebarTags,
//       comments,
//     } = req.body;

//     const arr = (v) => (Array.isArray(v) ? v : JSON.parse(v || "[]"));

//     if (title) {
//       blog.title = title;
//       blog.slug = slugify(title, { lower: true, strict: true });
//     }
//     if (author) blog.author = author;

//     if (content) blog.content = arr(content);
//     if (sectionTitle) blog.sectionTitle = sectionTitle;
//     if (points) blog.points = arr(points);
//     if (tags) blog.tags = arr(tags);
//     if (sidebarTags) blog.sidebarTags = arr(sidebarTags);

//     // ---------------------- FIX COMMENTS ----------------------
//     if (comments) {
//       const parsed = JSON.parse(comments);
//       let updated = [];

//       for (let i = 0; i < parsed.length; i++) {
//         let imageUrl = parsed[i].image || null;

//         if (req.files[`commentImage_${i}`]?.[0]) {
//           const upload = await cloudinary.uploader.upload(
//             req.files[`commentImage_${i}`][0].path,
//             { folder: "blogs/comments" }
//           );
//           imageUrl = upload.secure_url;
//         }

//         updated.push({
//           name: parsed[i].name,
//           text: parsed[i].text,
//           image: imageUrl,
//         });
//       }

//       blog.comments = updated;
//     }

//     // Images
//     if (req.files?.mainImage?.[0]) {
//       const upload = await cloudinary.uploader.upload(
//         req.files.mainImage[0].path,
//         { folder: "blogs" }
//       );
//       blog.mainImage = upload.secure_url;
//     }

//     if (req.files?.sectionImage?.[0]) {
//       const upload = await cloudinary.uploader.upload(
//         req.files.sectionImage[0].path,
//         { folder: "blogs" }
//       );
//       blog.sectionImage = upload.secure_url;
//     }

//     await blog.save();
//     res.json(blog);
//   } catch (err) {
//     console.log("Error updating blog:", err);
//     res.status(500).json({ message: "Error updating blog" });
//   }
// };


// // -------------------- DELETE BLOG --------------------
// export const deleteBlog = async (req, res) => {
//   try {
//     const blog = await Blog.findByIdAndDelete(req.params.id);

//     if (!blog) {
//       return res.status(404).json({ message: "Blog not found" });
//     }

//     res.json({ message: "Blog deleted successfully" });
//   } catch (error) {
//     console.error("Error deleting blog:", error);
//     res.status(500).json({ message: "Error deleting blog" });
//   }
// };


// // -------------------- ADD COMMENT --------------------
// export const addComment = async (req, res) => {
//   try {
//     const { name, text } = req.body;
//     const blog = await Blog.findById(req.params.id);

//     if (!blog) return res.status(404).json({ message: "Blog not found" });

//     let imageUrl = null;

//     if (req.files?.commentImage?.[0]) {
//       const upload = await cloudinary.uploader.upload(
//         req.files.commentImage[0].path,
//         { folder: "blogs/comments" }
//       );
//       imageUrl = upload.secure_url;
//     }

//     blog.comments.push({ name, text, image: imageUrl });

//     await blog.save();
//     res.status(201).json(blog.comments);
//   } catch (error) {
//     console.error("Error adding comment:", error);
//     res.status(500).json({ message: "Error adding comment" });
//   }
// };

// // -------------------- DELETE COMMENT --------------------
// export const deleteComment = async (req, res) => {
//   try {
//     const { id, commentId } = req.params;

//     const blog = await Blog.findById(id);
//     if (!blog) return res.status(404).json({ message: "Blog not found" });

//     blog.comments = blog.comments.filter(
//       (c) => c._id.toString() !== commentId
//     );

//     await blog.save();
//     res.json({ message: "Comment deleted", comments: blog.comments });
//   } catch (error) {
//     console.error("Error deleting comment:", error);
//     res.status(500).json({ message: "Error deleting comment" });
//   }
// };




import Blog from "../models/Blog.js";
import slugify from "slugify";
import cloudinary from "../utils/cloudinary.js";

// Helper to parse arrays/objects from FormData
const parseJSON = (value) => {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  try {
    return JSON.parse(value);
  } catch {
    return [];
  }
};

// -------------------- CREATE BLOG --------------------
export const createBlog = async (req, res) => {
  try {
    const {
      title,
      author,
      content,
      sections,
      sectionTitle,
      points,
      tags,
      sidebarTags,
      comments,
      status,
    } = req.body;

    const mainFile = req.files?.mainImage?.[0];
    const sectionFile = req.files?.sectionImage?.[0];

    if (!mainFile) {
      return res.status(400).json({ message: "Main image is required" });
    }

    // Upload main image
    const mainUpload = await cloudinary.uploader.upload(mainFile.path, {
      folder: "blogs",
    });

    // Upload section image (optional)
    let sectionUpload = null;
    if (sectionFile) {
      sectionUpload = await cloudinary.uploader.upload(sectionFile.path, {
        folder: "blogs",
      });
    }

    // Generate unique slug
    let slug = slugify(title, { lower: true, strict: true });
    
    // Check for duplicate slug and append number if needed
    const existingBlog = await Blog.findOne({ slug });
    if (existingBlog) {
      slug = `${slug}-${Date.now()}`;
    }

    // Process comment images
    let processedComments = [];
    const parsedComments = parseJSON(comments);

    for (let i = 0; i < parsedComments.length; i++) {
      let imageUrl = null;

      if (req.files[`commentImage_${i}`]?.[0]) {
        const upload = await cloudinary.uploader.upload(
          req.files[`commentImage_${i}`][0].path,
          { folder: "blogs/comments" }
        );
        imageUrl = upload.secure_url;
      }

      processedComments.push({
        name: parsedComments[i].name || "",
        text: parsedComments[i].text || "",
        image: imageUrl,
      });
    }

    // Create blog
    const blog = await Blog.create({
      title,
      author: author || "Admin",
      mainImage: mainUpload.secure_url,
      sectionImage: sectionUpload?.secure_url || null,
      content: parseJSON(content),
      sections: parseJSON(sections),
      sectionTitle: parseJSON(sectionTitle),
      points: parseJSON(points),
      tags: parseJSON(tags),
      sidebarTags: parseJSON(sidebarTags),
      slug,
      comments: processedComments,
      // status: status || "active", // Uncomment if you add status to model
    });

    res.status(201).json(blog);
  } catch (err) {
    console.error("Error creating blog:", err);
    res.status(500).json({ 
      message: "Error creating blog",
      error: err.message 
    });
  }
};

// -------------------- GET ALL BLOGS --------------------
export const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    console.error("Error fetching blogs:", error);
    res.status(500).json({ message: "Error fetching blogs" });
  }
};

// -------------------- GET SINGLE BLOG BY SLUG --------------------
export const getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug });
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    res.json(blog);
  } catch (error) {
    console.error("Error fetching blog:", error);
    res.status(500).json({ message: "Error fetching blog" });
  }
};

// -------------------- UPDATE BLOG --------------------
export const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    const {
      title,
      author,
      content,
      sections,
      sectionTitle,
      points,
      tags,
      sidebarTags,
      comments,
      status,
    } = req.body;

    // Update title and slug if title changed
    if (title && title !== blog.title) {
      let newSlug = slugify(title, { lower: true, strict: true });
      
      // Check for duplicate slug (excluding current blog)
      const existingBlog = await Blog.findOne({ 
        slug: newSlug, 
        _id: { $ne: req.params.id } 
      });
      
      if (existingBlog) {
        newSlug = `${newSlug}-${Date.now()}`;
      }
      
      blog.title = title;
      blog.slug = newSlug;
    }

    // Update other fields
    if (author !== undefined) blog.author = author;
    if (content !== undefined) blog.content = parseJSON(content);
    if (sections !== undefined) blog.sections = parseJSON(sections);
    if (sectionTitle !== undefined) blog.sectionTitle = parseJSON(sectionTitle);
    if (points !== undefined) blog.points = parseJSON(points);
    if (tags !== undefined) blog.tags = parseJSON(tags);
    if (sidebarTags !== undefined) blog.sidebarTags = parseJSON(sidebarTags);
    // if (status !== undefined) blog.status = status; // Uncomment if using status

    // Process comments with images
    if (comments !== undefined) {
      const parsed = parseJSON(comments);
      let updatedComments = [];

      for (let i = 0; i < parsed.length; i++) {
        let imageUrl = parsed[i].image || null;

        // If new image uploaded for this comment
        if (req.files[`commentImage_${i}`]?.[0]) {
          const upload = await cloudinary.uploader.upload(
            req.files[`commentImage_${i}`][0].path,
            { folder: "blogs/comments" }
          );
          imageUrl = upload.secure_url;
        }

        updatedComments.push({
          name: parsed[i].name || "",
          text: parsed[i].text || "",
          image: imageUrl,
        });
      }

      blog.comments = updatedComments;
    }

    // Update main image if new one uploaded
    if (req.files?.mainImage?.[0]) {
      const upload = await cloudinary.uploader.upload(
        req.files.mainImage[0].path,
        { folder: "blogs" }
      );
      blog.mainImage = upload.secure_url;
    }

    // Update section image if new one uploaded
    if (req.files?.sectionImage?.[0]) {
      const upload = await cloudinary.uploader.upload(
        req.files.sectionImage[0].path,
        { folder: "blogs" }
      );
      blog.sectionImage = upload.secure_url;
    }

    await blog.save();
    res.json(blog);
  } catch (err) {
    console.error("Error updating blog:", err);
    res.status(500).json({ 
      message: "Error updating blog",
      error: err.message 
    });
  }
};

// -------------------- DELETE BLOG --------------------
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    // Optional: Delete images from Cloudinary
    // You might want to extract public_id from URL and delete
    // await cloudinary.uploader.destroy(publicId);

    res.json({ message: "Blog deleted successfully" });
  } catch (error) {
    console.error("Error deleting blog:", error);
    res.status(500).json({ message: "Error deleting blog" });
  }
};

// -------------------- ADD COMMENT --------------------
export const addComment = async (req, res) => {
  try {
    const { name, text } = req.body;
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    let imageUrl = null;

    if (req.files?.commentImage?.[0]) {
      const upload = await cloudinary.uploader.upload(
        req.files.commentImage[0].path,
        { folder: "blogs/comments" }
      );
      imageUrl = upload.secure_url;
    }

    blog.comments.push({ 
      name: name || "", 
      text: text || "", 
      image: imageUrl 
    });

    await blog.save();
    res.status(201).json(blog.comments);
  } catch (error) {
    console.error("Error adding comment:", error);
    res.status(500).json({ message: "Error adding comment" });
  }
};

// -------------------- DELETE COMMENT --------------------
export const deleteComment = async (req, res) => {
  try {
    const { id, commentId } = req.params;

    const blog = await Blog.findById(id);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    blog.comments = blog.comments.filter(
      (c) => c._id.toString() !== commentId
    );

    await blog.save();
    res.json({ message: "Comment deleted", comments: blog.comments });
  } catch (error) {
    console.error("Error deleting comment:", error);
    res.status(500).json({ message: "Error deleting comment" });
  }
};
