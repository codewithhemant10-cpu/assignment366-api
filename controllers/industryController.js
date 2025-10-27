import mongoose from "mongoose";
import IndustryCategory from "../models/IndustryCategory.js";
import IndustryDetail from "../models/IndustryDetail.js";
import slugify from "slugify";

// ---------------- CATEGORY CRUD ----------------

// Create Category
export const createIndustryCategory = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: "Name is required" });

    const image = req.file ? req.file.filename : "";
    const slug = slugify(name, { lower: true, strict: true });

    const category = new IndustryCategory({ name, image, slug });
    await category.save();

    res.status(201).json(category);
  } catch (err) {
    console.error("❌ Error creating category:", err);
    res.status(500).json({ message: err.message });
  }
};

// Get All Categories
export const getIndustryCategories = async (req, res) => {
  try {
    const categories = await IndustryCategory.find();
    res.status(200).json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Category
export const updateIndustryCategory = async (req, res) => {
  try {
    const { name } = req.body;
    const image = req.file ? req.file.filename : undefined;

    const slug = name ? slugify(name, { lower: true, strict: true }) : undefined;

    const updateData = { name };
    if (slug) updateData.slug = slug;
    if (image) updateData.image = image;

    const category = await IndustryCategory.findByIdAndUpdate(req.params.id, updateData, { new: true });

    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete Category
export const deleteIndustryCategory = async (req, res) => {
  try {
    await IndustryCategory.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ---------------- DETAIL CRUD ----------------

// Create Detail
export const createIndustryDetail = async (req, res) => {
  try {
    const {
      category,
      heroTitle,
      heroDesc,
      tdTitle,
      tdDesc,
      servicesTitle,
      whyTitle,
      servicesCards = [],
      whyPoints = [],
    } = req.body;

    if (!category || !mongoose.Types.ObjectId.isValid(category)) {
      return res.status(400).json({ message: "Valid Category is required" });
    }

    const existingCategory = await IndustryCategory.findById(category);
    if (!existingCategory) return res.status(400).json({ message: "Category not found" });

    const heroSection = {
      title: heroTitle || "",
      description: heroDesc || "",
      icon: req.files?.find(f => f.fieldname === "heroIcon")?.filename || "",
    };

    const parsedServicesCards = Array.isArray(servicesCards)
      ? servicesCards.map((card, idx) => ({
          title: card.title || "",
          description: card.description || "",
          icon:
            req.files?.find(f => f.fieldname === `servicesCards[${idx}][icon]`)?.filename || "",
        }))
      : [];

    const parsedWhyPoints = Array.isArray(whyPoints)
      ? whyPoints.map(point => ({
          heading: point.heading || "",
          description: point.description || "",
        }))
      : [];

    const detail = new IndustryDetail({
      category,
      heroSection,
      TitleDescriptionSection: { title: tdTitle || "", description: tdDesc || "" },
      servicesSection: { title: servicesTitle || "", cards: parsedServicesCards },
      whyChooseUsSection: { title: whyTitle || "", points: parsedWhyPoints },
    });

    await detail.save();
    res.status(201).json(detail);
  } catch (err) {
    console.error("❌ Error creating detail:", err);
    res.status(500).json({ message: err.message });
  }
};

// Get All Details
export const getAllIndustryDetails = async (req, res) => {
  try {
    const details = await IndustryDetail.find().populate("category");
    res.json(details);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get Detail by Category Slug
export const getIndustryDetailBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const category = await IndustryCategory.findOne({ slug });
    if (!category) return res.status(404).json({ message: "Category not found" });

    const detail = await IndustryDetail.findOne({ category: category._id }).populate("category");
    if (!detail) return res.status(404).json({ message: "Detail not found" });

    res.json(detail);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Detail
export const updateIndustryDetail = async (req, res) => {
  try {
    const {
      category,
      heroTitle,
      heroDesc,
      tdTitle,
      tdDesc,
      servicesTitle,
      whyTitle,
      servicesCards = [],
      whyPoints = [],
    } = req.body;

    const existingDetail = await IndustryDetail.findById(req.params.id);
    if (!existingDetail) return res.status(404).json({ message: "Detail not found" });

    const updateData = {};

    if (heroTitle || heroDesc || req.files?.find(f => f.fieldname === "heroIcon")) {
      const newIcon = req.files?.find(f => f.fieldname === "heroIcon")?.filename;
      updateData.heroSection = {
        title: heroTitle || existingDetail.heroSection?.title || "",
        description: heroDesc || existingDetail.heroSection?.description || "",
        icon: newIcon !== undefined ? newIcon : existingDetail.heroSection?.icon || "",
      };
    }

    if (tdTitle || tdDesc) {
      updateData.TitleDescriptionSection = {
        title: tdTitle || existingDetail.TitleDescriptionSection?.title || "",
        description: tdDesc || existingDetail.TitleDescriptionSection?.description || "",
      };
    }

    if (servicesCards.length || servicesTitle) {
      updateData.servicesSection = {
        title: servicesTitle || existingDetail.servicesSection?.title || "",
        cards: Array.isArray(servicesCards)
          ? servicesCards.map((card, idx) => ({
              title: card.title || "",
              description: card.description || "",
              icon:
                req.files?.find(f => f.fieldname === `servicesCards[${idx}][icon]`)?.filename ||
                existingDetail.servicesSection?.cards?.[idx]?.icon ||
                "",
            }))
          : existingDetail.servicesSection?.cards || [],
      };
    }

    if (whyPoints.length || whyTitle) {
      updateData.whyChooseUsSection = {
        title: whyTitle || existingDetail.whyChooseUsSection?.title || "",
        points: Array.isArray(whyPoints)
          ? whyPoints.map(point => ({
              heading: point.heading || "",
              description: point.description || "",
            }))
          : existingDetail.whyChooseUsSection?.points || [],
      };
    }

    if (category && mongoose.Types.ObjectId.isValid(category))
      updateData.category = category;

    const detail = await IndustryDetail.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(detail);
  } catch (err) {
    console.error("❌ Update Detail Error:", err);
    res.status(500).json({ message: err.message });
  }
};

// Delete Detail
export const deleteIndustryDetail = async (req, res) => {
  try {
    await IndustryDetail.findByIdAndDelete(req.params.id);
    res.json({ message: "Detail deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
