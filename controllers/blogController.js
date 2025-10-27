import Blog from "../models/BlogModel.js";
import fs from "fs";

// Get all blogs (public)
export const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ message: "Error fetching blogs", error });
  }
};

// Create a new blog (admin only)
export const createBlog = async (req, res) => {
  try {
    const { title, author, category, description } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : "";

    const blog = new Blog({
      title,
      author,
      category,
      description,
      image,
    });

    await blog.save();
    res.status(201).json({ message: "Blog added successfully", blog });
  } catch (error) {
    res.status(500).json({ message: "Error creating blog", error });
  }
};

// Update a blog (admin only)
export const updateBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, author, category, description } = req.body;

    const blog = await Blog.findById(id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    // If a new image is uploaded, delete old one and replace
    if (req.file) {
      if (blog.image && fs.existsSync(`.${blog.image}`)) {
        fs.unlinkSync(`.${blog.image}`);
      }
      blog.image = `/uploads/${req.file.filename}`;
    }

    blog.title = title;
    blog.author = author;
    blog.category = category;
    blog.description = description;

    await blog.save();
    res.json({ message: "Blog updated successfully", blog });
  } catch (error) {
    res.status(500).json({ message: "Error updating blog", error });
  }
};

// Delete a blog (admin only)
export const deleteBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const blog = await Blog.findById(id);
    if (!blog) return res.status(404).json({ message: "Blog not found" });

    // Delete image from folder if exists
    if (blog.image && fs.existsSync(`.${blog.image}`)) {
      fs.unlinkSync(`.${blog.image}`);
    }

    await Blog.findByIdAndDelete(id);
    res.json({ message: "Blog deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting blog", error });
  }
};
