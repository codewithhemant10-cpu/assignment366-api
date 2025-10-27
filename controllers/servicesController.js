import mongoose from "mongoose";
import ServiceCategory from "../models/ServiceCategory.js";
import ServiceSubCategory from "../models/ServiceSubCategory.js";
import ServiceDetail from "../models/ServiceDetail.js";
import slugify from "slugify";
import fs from "fs";
import path from "path";

// Helper function to delete old file
const deleteFile = (filename) => {
  if (filename) {
    const filePath = path.join("uploads", filename);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
};

// ---------------- CATEGORY CRUD ----------------
export const createCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }
    
    const slug = slugify(name, { lower: true, strict: true });
    const image = req.file ? req.file.filename : null;
    
    const category = new ServiceCategory({ name, slug, image });
    await category.save();
    res.status(201).json(category);
  } catch (err) {
    console.error("❌ Create Category Error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const getCategories = async (req, res) => {
  try {
    const categories = await ServiceCategory.find().sort({ createdAt: -1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: "Name is required" });
    }

    const category = await ServiceCategory.findById(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    const slug = slugify(name, { lower: true, strict: true });
    
    if (req.file) {
      if (category.image) deleteFile(category.image);
      category.image = req.file.filename;
    }
    
    category.name = name;
    category.slug = slug;
    await category.save();
    
    res.json(category);
  } catch (err) {
    console.error("❌ Update Category Error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    const category = await ServiceCategory.findByIdAndDelete(req.params.id);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    
    if (category.image) deleteFile(category.image);
    res.json({ message: "Category deleted" });
  } catch (err) {
    console.error("❌ Delete Category Error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ---------------- SUBCATEGORY CRUD ----------------
export const createSubCategory = async (req, res) => {
  try {
    const { name, category } = req.body;
    if (!name || !category) {
      return res.status(400).json({ message: "Name and category are required" });
    }

    const categoryExists = await ServiceCategory.findById(category);
    if (!categoryExists) {
      return res.status(400).json({ message: "Category not found" });
    }

    const slug = slugify(name, { lower: true, strict: true });
    const image = req.file ? req.file.filename : null;
    
    const subCategory = new ServiceSubCategory({ name, category, slug, image });
    await subCategory.save();
    res.status(201).json(subCategory);
  } catch (err) {
    console.error("❌ Create SubCategory Error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const getSubCategories = async (req, res) => {
  try {
    const subs = await ServiceSubCategory.find().populate("category").sort({ createdAt: -1 });
    res.json(subs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateSubCategory = async (req, res) => {
  try {
    const { name, category } = req.body;
    if (!name || !category) {
      return res.status(400).json({ message: "Name and category are required" });
    }

    const subCategory = await ServiceSubCategory.findById(req.params.id);
    if (!subCategory) {
      return res.status(404).json({ message: "Subcategory not found" });
    }

    const categoryExists = await ServiceCategory.findById(category);
    if (!categoryExists) {
      return res.status(400).json({ message: "Category not found" });
    }

    const slug = slugify(name, { lower: true, strict: true });
    
    if (req.file) {
      if (subCategory.image) deleteFile(subCategory.image);
      subCategory.image = req.file.filename;
    }
    
    subCategory.name = name;
    subCategory.category = category;
    subCategory.slug = slug;
    await subCategory.save();

    res.json(subCategory);
  } catch (err) {
    console.error("❌ Update SubCategory Error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const deleteSubCategory = async (req, res) => {
  try {
    const sub = await ServiceSubCategory.findByIdAndDelete(req.params.id);
    if (!sub) {
      return res.status(404).json({ message: "Subcategory not found" });
    }
    
    if (sub.image) deleteFile(sub.image);
    res.json({ message: "Subcategory deleted" });
  } catch (err) {
    console.error("❌ Delete SubCategory Error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ---------------- DETAILS CRUD ----------------
export const createDetail = async (req, res) => {
  try {
    console.log("📦 Request Body Keys:", Object.keys(req.body));
    console.log("📁 Request Files:", req.files?.length || 0, "files");

    const { subCategory } = req.body;

    if (!subCategory || !mongoose.Types.ObjectId.isValid(subCategory)) {
      return res.status(400).json({ message: "Valid SubCategory is required" });
    }

    const subExists = await ServiceSubCategory.findById(subCategory);
    if (!subExists) {
      return res.status(404).json({ message: "SubCategory not found" });
    }

    const existingDetail = await ServiceDetail.findOne({ subCategory });
    if (existingDetail) {
      return res.status(400).json({
        message: "Detail already exists for this subcategory. Please update instead.",
      });
    }

    // Parse JSON strings from FormData
    const heroSection = req.body.heroSection ? JSON.parse(req.body.heroSection) : {};
    const titleDescriptionSections = req.body.titleDescriptionSections ? JSON.parse(req.body.titleDescriptionSections) : [];
    const servicesSection = req.body.servicesSection ? JSON.parse(req.body.servicesSection) : {};
    const whyChooseUsSection = req.body.whyChooseUsSection ? JSON.parse(req.body.whyChooseUsSection) : {};
    const developmentProcess = req.body.developmentProcess ? JSON.parse(req.body.developmentProcess) : { title: "", cards: [] };
    const pricingSection = req.body.pricingSection ? JSON.parse(req.body.pricingSection) : { title: "", plans: [] };
    const developmentProcessTitle = req.body.developmentProcessTitle || "";

    // Handle uploaded files
    const files = req.files || [];
    files.forEach((file) => {
      const field = file.fieldname;

      if (field === "heroSection[image]") {
        heroSection.image = file.filename;
      } else if (field.match(/servicesSection\[cards\]\[(\d+)\]\[icon\]/)) {
        const match = field.match(/\[(\d+)\]/);
        if (match && servicesSection.cards && servicesSection.cards[parseInt(match[1])]) {
          servicesSection.cards[parseInt(match[1])].icon = file.filename;
        }
      } else if (field.match(/developmentProcess\[cards\]\[(\d+)\]\[icon\]/)) {
        const match = field.match(/\[(\d+)\]/);
        if (match && developmentProcess.cards && developmentProcess.cards[parseInt(match[1])]) {
          developmentProcess.cards[parseInt(match[1])].icon = file.filename;
        }
      }
    });

    // Create new detail document
    const detail = new ServiceDetail({
      subCategory,
      heroSection,
      titleDescriptionSections,
      developmentProcess,
      servicesSection,
      whyChooseUsSection,
      pricingSection,
      developmentProcessTitle
    });

    await detail.save();
    console.log("✅ Detail created successfully");
    res.status(201).json(detail);
  } catch (err) {
    console.error("❌ Create Detail Error:", err);
    res.status(500).json({ message: err.message, stack: err.stack });
  }
};

export const updateDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const detail = await ServiceDetail.findById(id);
    if (!detail) {
      return res.status(404).json({ message: "Detail not found" });
    }

    const { subCategory } = req.body;

    if (subCategory && mongoose.Types.ObjectId.isValid(subCategory)) {
      const subExists = await ServiceSubCategory.findById(subCategory);
      if (!subExists) return res.status(400).json({ message: "SubCategory not found" });
      detail.subCategory = subCategory;
    }

    // Parse JSON strings from FormData
    const parsedHero = req.body.heroSection ? JSON.parse(req.body.heroSection) : {};
    const parsedTitleDesc = req.body.titleDescriptionSections ? JSON.parse(req.body.titleDescriptionSections) : [];
    const parsedServices = req.body.servicesSection ? JSON.parse(req.body.servicesSection) : {};
    const parsedWhy = req.body.whyChooseUsSection ? JSON.parse(req.body.whyChooseUsSection) : {};
    const parsedProcess = req.body.developmentProcess ? JSON.parse(req.body.developmentProcess) : null;
    const parsedPricing = req.body.pricingSection ? JSON.parse(req.body.pricingSection) : {};

    // Merge with existing data
    const heroSection = { 
      ...detail.heroSection?.toObject?.() || detail.heroSection || {}, 
      ...parsedHero 
    };
    
    const servicesSection = { 
      ...detail.servicesSection?.toObject?.() || detail.servicesSection || {}, 
      ...parsedServices 
    };
    
    // Preserve existing icons if no new data provided
    if (servicesSection.cards) {
      servicesSection.cards = servicesSection.cards.map((card, idx) => ({
        ...card,
        icon: card.icon || detail.servicesSection?.cards?.[idx]?.icon || null
      }));
    }

    // Handle developmentProcess (now with title and cards structure)
    let developmentProcess = detail.developmentProcess?.toObject?.() || detail.developmentProcess || { title: "", cards: [] };
    
    if (parsedProcess) {
      developmentProcess = {
        title: parsedProcess.title || developmentProcess.title || "",
        cards: parsedProcess.cards?.length > 0 
          ? parsedProcess.cards.map((card, idx) => ({
              ...card,
              icon: card.icon || detail.developmentProcess?.cards?.[idx]?.icon || null
            }))
          : developmentProcess.cards || []
      };
    }

    // Handle uploaded files
    const files = req.files || [];
    files.forEach((file) => {
      const field = file.fieldname;

      if (field === "heroSection[image]") {
        if (detail.heroSection?.image) deleteFile(detail.heroSection.image);
        heroSection.image = file.filename;
      } else if (field.match(/servicesSection\[cards\]\[(\d+)\]\[icon\]/)) {
        const match = field.match(/\[(\d+)\]/);
        if (match && servicesSection.cards) {
          const idx = parseInt(match[1]);
          if (detail.servicesSection?.cards?.[idx]?.icon) {
            deleteFile(detail.servicesSection.cards[idx].icon);
          }
          servicesSection.cards[idx].icon = file.filename;
        }
      } else if (field.match(/developmentProcess\[cards\]\[(\d+)\]\[icon\]/)) {
        const match = field.match(/\[(\d+)\]/);
        if (match && developmentProcess.cards) {
          const idx = parseInt(match[1]);
          if (detail.developmentProcess?.cards?.[idx]?.icon) {
            deleteFile(detail.developmentProcess.cards[idx].icon);
          }
          developmentProcess.cards[idx].icon = file.filename;
        }
      }
    });

    // Update detail
    detail.heroSection = heroSection;
    detail.titleDescriptionSections = parsedTitleDesc.length > 0 ? parsedTitleDesc : detail.titleDescriptionSections;
    detail.developmentProcess = developmentProcess;
    detail.servicesSection = servicesSection;
    detail.whyChooseUsSection = Object.keys(parsedWhy).length > 0 ? parsedWhy : detail.whyChooseUsSection;
    detail.pricingSection = Object.keys(parsedPricing).length > 0 ? parsedPricing : detail.pricingSection;
    detail.developmentProcessTitle = req.body.developmentProcessTitle || detail.developmentProcessTitle || "";

    await detail.save();
    console.log("✅ Detail updated successfully");
    res.json(detail);
  } catch (err) {
    console.error("❌ Update Detail Error:", err);
    res.status(500).json({ message: err.message, stack: err.stack });
  }
};

export const deleteDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const detail = await ServiceDetail.findById(id);
    if (!detail) {
      return res.status(404).json({ message: "Detail not found" });
    }

    // Delete all related uploaded files
    if (detail.heroSection?.image) deleteFile(detail.heroSection.image);
    detail.servicesSection?.cards?.forEach((card) => {
      if (card.icon) deleteFile(card.icon);
    });
    detail.developmentProcess?.cards?.forEach((card) => {
      if (card.icon) deleteFile(card.icon);
    });

    await ServiceDetail.findByIdAndDelete(id);
    res.json({ message: "Detail deleted successfully" });
  } catch (err) {
    console.error("❌ Delete Detail Error:", err);
    res.status(500).json({ message: err.message });
  }
};

// ---------------- USER SIDE ----------------
export const getAllDetails = async (req, res) => {
  try {
    const details = await ServiceDetail.find()
      .populate({ 
        path: "subCategory", 
        populate: { path: "category" } 
      })
      .sort({ createdAt: -1 });
    res.json(details);
  } catch (err) {
    console.error("❌ Get All Details Error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const getDetailBySubCategorySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    
    const subCategory = await ServiceSubCategory.findOne({ slug });
    if (!subCategory) {
      return res.status(404).json({ message: "SubCategory not found" });
    }

    const detail = await ServiceDetail.findOne({ subCategory: subCategory._id })
      .populate({
        path: "subCategory",
        populate: { path: "category" }
      });
      
    if (!detail) {
      return res.status(404).json({ message: "Detail not found for this subcategory" });
    }

    res.json(detail);
  } catch (err) {
    console.error("❌ Get Detail by Slug Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ---------------- PUBLIC MENU ----------------
export const getMenuStructure = async (req, res) => {
  try {
    const categories = await ServiceCategory.find().sort({ name: 1 });
    
    const menu = await Promise.all(
      categories.map(async (cat) => {
        const subcategories = await ServiceSubCategory
          .find({ category: cat._id })
          .sort({ name: 1 });
          
        return {
          _id: cat._id,
          name: cat.name,
          slug: cat.slug,
          image: cat.image,
          subcategories: subcategories.map((sub) => ({
            _id: sub._id,
            name: sub.name,
            slug: sub.slug,
            image: sub.image,
          })),
        };
      })
    );

    res.status(200).json(menu);
  } catch (error) {
    console.error("❌ Error fetching menu:", error);
    res.status(500).json({ 
      message: "Failed to fetch menu", 
      error: error.message 
    });
  }
};