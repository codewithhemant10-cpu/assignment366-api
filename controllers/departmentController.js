import Department from "../models/Department.js";
import slugify from "slugify";
import cloudinary from "../utils/cloudinary.js";

// ---------------------------------------
// CREATE DEPARTMENT
// ---------------------------------------
export const createDepartment = async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });

    const slug = slugify(title, { lower: true, strict: true });

    // Check if department already exists
    const existing = await Department.findOne({ slug });
    if (existing) {
      return res.status(400).json({ message: "Department already exists" });
    }

    const dept = await Department.create({ title, slug });
    res.json({ success: true, dept });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------------------
// GET ALL DEPARTMENTS
// ---------------------------------------
export const getDepartments = async (req, res) => {
  try {
    const data = await Department.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------------------
// UPDATE DEPARTMENT
// ---------------------------------------
export const updateDepartment = async (req, res) => {
  try {
    const { slug } = req.params;
    const { title } = req.body;

    if (!title) return res.status(400).json({ message: "Title is required" });

    const newSlug = slugify(title, { lower: true, strict: true });

    const dept = await Department.findOneAndUpdate(
      { slug },
      { title, slug: newSlug },
      { new: true }
    );

    if (!dept) return res.status(404).json({ message: "Department not found" });

    res.json({ success: true, dept });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------------------
// DELETE DEPARTMENT
// ---------------------------------------
export const deleteDepartment = async (req, res) => {
  try {
    const { slug } = req.params;

    const dept = await Department.findOneAndDelete({ slug });

    if (!dept) return res.status(404).json({ message: "Department not found" });

    res.json({ success: true, message: "Department deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------------------
// CREATE SUBCATEGORY
// ---------------------------------------
export const createSubcategory = async (req, res) => {
  try {
    const { deptSlug } = req.params;
    const { title } = req.body;

    if (!title) return res.status(400).json({ message: "Title is required" });

    const dept = await Department.findOne({ slug: deptSlug });
    if (!dept) return res.status(404).json({ message: "Department not found" });

    const subSlug = slugify(title, { lower: true, strict: true });

    // Check if subcategory already exists
    const exists = dept.subcategories.find((s) => s.slug === subSlug);
    if (exists) {
      return res.status(400).json({ message: "Subcategory already exists" });
    }

    dept.subcategories.push({ title, slug: subSlug });
    await dept.save();

    res.json({ success: true, dept });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------------------
// UPDATE SUBCATEGORY
// ---------------------------------------
export const updateSubcategory = async (req, res) => {
  try {
    const { deptSlug, subSlug } = req.params;
    const { title } = req.body;

    if (!title) return res.status(400).json({ message: "Title is required" });

    const dept = await Department.findOne({ slug: deptSlug });
    if (!dept) return res.status(404).json({ message: "Department not found" });

    const subcat = dept.subcategories.find((s) => s.slug === subSlug);
    if (!subcat) return res.status(404).json({ message: "Subcategory not found" });

    const newSlug = slugify(title, { lower: true, strict: true });

    subcat.title = title;
    subcat.slug = newSlug;

    await dept.save();

    res.json({ success: true, subcat });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------------------
// DELETE SUBCATEGORY
// ---------------------------------------
export const deleteSubcategory = async (req, res) => {
  try {
    const { deptSlug, subSlug } = req.params;

    const dept = await Department.findOne({ slug: deptSlug });
    if (!dept) return res.status(404).json({ message: "Department not found" });

    const subIndex = dept.subcategories.findIndex((s) => s.slug === subSlug);
    if (subIndex === -1) {
      return res.status(404).json({ message: "Subcategory not found" });
    }

    // Delete all images from missionVision before deleting subcategory
    const subcat = dept.subcategories[subIndex];
    if (subcat.missionVision && subcat.missionVision.length > 0) {
      for (const mv of subcat.missionVision) {
        if (mv.image) {
          try {
            const publicId = mv.image.split("/").pop().split(".")[0];
            await cloudinary.uploader.destroy(`missionVision/${publicId}`);
          } catch (err) {
            console.error("Error deleting image:", err);
          }
        }
      }
    }

    dept.subcategories.splice(subIndex, 1);
    await dept.save();

    res.json({ success: true, message: "Subcategory deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------------------
// GET SUBCATEGORY DETAILS
// ---------------------------------------
export const getSubcategoryDetails = async (req, res) => {
  try {
    const { subSlug } = req.params;

    const dept = await Department.findOne({ "subcategories.slug": subSlug });
    if (!dept) return res.status(404).json({ message: "Subcategory not found" });

    const subcat = dept.subcategories.find((s) => s.slug === subSlug);
    res.json(subcat);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------------------
// ADD TITLE/DESCRIPTION SECTION
// ---------------------------------------
export const addTitleDescription = async (req, res) => {
  try {
    const { subSlug } = req.params;
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Title and description are required" });
    }

    const dept = await Department.findOne({ "subcategories.slug": subSlug });
    if (!dept) return res.status(404).json({ message: "Subcategory not found" });

    const subcat = dept.subcategories.find((s) => s.slug === subSlug);

    // Ensure description is an array
    const descArray = Array.isArray(description) ? description : [description];

    subcat.titleDescription.push({ title, description: descArray });
    await dept.save();

    res.json({ success: true, subcat });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------------------
// ADD SERVICES
// ---------------------------------------
export const addServices = async (req, res) => {
  try {
    const { subSlug } = req.params;
    const { title, description } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: "Title and description are required" });
    }

    const dept = await Department.findOne({ "subcategories.slug": subSlug });
    if (!dept) return res.status(404).json({ message: "Subcategory not found" });

    const subcat = dept.subcategories.find((s) => s.slug === subSlug);

    // Ensure description is an array
    const descArray = Array.isArray(description) ? description : [description];

    subcat.services.push({ title, description: descArray });
    await dept.save();

    res.json({ success: true, subcat });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------------------
// ADD MISSION/VISION WITH IMAGE
// ---------------------------------------
export const addMissionVision = async (req, res) => {
  try {
    const { subSlug } = req.params;
    const { title, description } = req.body;

    if (!title) return res.status(400).json({ message: "Title is required" });

    let imageUrl = "";

    if (req.file) {
      const upload = await cloudinary.uploader.upload(req.file.path, {
        folder: "missionVision",
      });
      imageUrl = upload.secure_url;
    }

    const dept = await Department.findOne({ "subcategories.slug": subSlug });
    if (!dept) return res.status(404).json({ message: "Subcategory not found" });

    const subcat = dept.subcategories.find((s) => s.slug === subSlug);

    subcat.missionVision.push({
      title,
      description: description || "",
      image: imageUrl,
    });

    await dept.save();

    res.json({ success: true, subcat });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------------------
// DELETE TITLE DESCRIPTION
// ---------------------------------------
export const deleteTitleDesc = async (req, res) => {
  try {
    const { subSlug, id } = req.params;

    const dept = await Department.findOne({ "subcategories.slug": subSlug });
    if (!dept) return res.status(404).json({ message: "Subcategory not found" });

    const subcat = dept.subcategories.find((s) => s.slug === subSlug);
    const item = subcat.titleDescription.id(id);

    if (!item) return res.status(404).json({ message: "Item not found" });

    item.deleteOne();
    await dept.save();

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------------------
// DELETE SERVICES
// ---------------------------------------
export const deleteService = async (req, res) => {
  try {
    const { subSlug, id } = req.params;

    const dept = await Department.findOne({ "subcategories.slug": subSlug });
    if (!dept) return res.status(404).json({ message: "Subcategory not found" });

    const subcat = dept.subcategories.find((s) => s.slug === subSlug);
    const item = subcat.services.id(id);

    if (!item) return res.status(404).json({ message: "Item not found" });

    item.deleteOne();
    await dept.save();

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ---------------------------------------
// DELETE MISSION/VISION + CLOUDINARY CLEANUP
// ---------------------------------------
export const deleteMissionVision = async (req, res) => {
  try {
    const { subSlug, id } = req.params;

    const dept = await Department.findOne({ "subcategories.slug": subSlug });
    if (!dept) return res.status(404).json({ message: "Subcategory not found" });

    const subcat = dept.subcategories.find((s) => s.slug === subSlug);
    const item = subcat.missionVision.id(id);

    if (!item) return res.status(404).json({ message: "Item not found" });

    // Delete from Cloudinary
    if (item.image) {
      try {
        const publicId = item.image.split("/").pop().split(".")[0];
        await cloudinary.uploader.destroy(`missionVision/${publicId}`);
      } catch (err) {
        console.error("Error deleting image from Cloudinary:", err);
      }
    }

    item.deleteOne();
    await dept.save();

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


