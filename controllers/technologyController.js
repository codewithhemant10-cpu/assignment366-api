import mongoose from "mongoose";
import TechnologyCategory from "../models/TechnologyCategory.js";
import TechnologySubCategory from "../models/TechnologySubCategory.js";
import TechnologyDetail from "../models/TechnologyDetail.js";
import slugify from "slugify";

// ---------------- CATEGORY CRUD ----------------
export const createCategory = async (req, res) => {
  try {
    const category = new TechnologyCategory(req.body);
    await category.save();
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCategories = async (req, res) => {
  try {
    const categories = await TechnologyCategory.find();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const category = await TechnologyCategory.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    await TechnologyCategory.findByIdAndDelete(req.params.id);
    res.json({ message: "Category deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ---------------- SUBCATEGORY CRUD ----------------
export const createSubCategory = async (req, res) => {
  try {
    const { name, category } = req.body;
    if (!name || !category) return res.status(400).json({ message: "Name and category are required" });

    const slug = slugify(name, { lower: true, strict: true });
    const subCategory = new TechnologySubCategory({ name, category, slug });
    await subCategory.save();
    res.status(201).json(subCategory);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getSubCategories = async (req, res) => {
  try {
    const subs = await TechnologySubCategory.find().populate("category");
    res.json(subs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateSubCategory = async (req, res) => {
  try {
    const { name, category } = req.body;
    if (!name || !category) return res.status(400).json({ message: "Name and category are required" });

    const slug = slugify(name, { lower: true, strict: true });
    const sub = await TechnologySubCategory.findByIdAndUpdate(
      req.params.id,
      { name, category, slug },
      { new: true }
    );

    if (!sub) return res.status(404).json({ message: "Subcategory not found" });
    res.json(sub);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteSubCategory = async (req, res) => {
  try {
    await TechnologySubCategory.findByIdAndDelete(req.params.id);
    res.json({ message: "Subcategory deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// ---------------- DETAILS CRUD ----------------
export const createDetail = async (req, res) => {
  try {
    const {
      subCategory,
      heroTitle,
      heroDesc,
      tdTitle,
      tdDesc,
      servicesTitle,
      whyTitle,
      servicesCards = [],
      whyPoints = [],
    } = req.body;

    // ✅ Validate subCategory
    if (!subCategory || !mongoose.Types.ObjectId.isValid(subCategory)) {
      return res.status(400).json({ message: "Valid SubCategory is required" });
    }

    const existingSub = await TechnologySubCategory.findById(subCategory);
    if (!existingSub) return res.status(400).json({ message: "SubCategory not found" });

    // 📝 Hero Section
    const heroSection = {
      title: heroTitle || "",
      description: heroDesc || "",
      icon: req.files?.find(f => f.fieldname === "heroIcon")?.filename || "",
    };

    // 📝 Services Section
    const parsedServicesCards = Array.isArray(servicesCards)
      ? servicesCards.map((card, idx) => ({
        title: card.title || "",
        description: card.description || "",
        icon:
          req.files?.find(f => f.fieldname === `servicesCards[${idx}][icon]`)?.filename || "",
      }))
      : [];

    // 📝 Why Section
    const parsedWhyPoints = Array.isArray(whyPoints)
      ? whyPoints.map(point => ({
        heading: point.heading || "",
        description: point.description || "",
      }))
      : [];

    const detail = new TechnologyDetail({
      subCategory,
      heroSection,
      TitleDescriptionSection: { title: tdTitle || "", description: tdDesc || "" },
      servicesSection: { title: servicesTitle || "", cards: parsedServicesCards },
      whyChooseUsSection: { title: whyTitle || "", points: parsedWhyPoints },
    });

    await detail.save();
    res.status(201).json(detail);
  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const updateDetail = async (req, res) => {
  try {
    const {
      subCategory,
      heroTitle,
      heroDesc,
      tdTitle,
      tdDesc,
      servicesTitle,
      whyTitle,
      servicesCards = [],
      whyPoints = [],
    } = req.body;

    const existingDetail = await TechnologyDetail.findById(req.params.id);
    if (!existingDetail) return res.status(404).json({ message: "Detail not found" });

    const updateData = {};

    // ✅ Hero Section
    if (heroTitle || heroDesc || req.files?.find(f => f.fieldname === "heroIcon")) {
      const newIcon = req.files?.find(f => f.fieldname === "heroIcon")?.filename;
      updateData.heroSection = {
        title: heroTitle || existingDetail.heroSection?.title || "",
        description: heroDesc || existingDetail.heroSection?.description || "",
        icon: newIcon !== undefined ? newIcon : existingDetail.heroSection?.icon || "",
      };
    }

    // ✅ Title & Description Section
    if (tdTitle || tdDesc) {
      updateData.TitleDescriptionSection = {
        title: tdTitle || existingDetail.TitleDescriptionSection?.title || "",
        description: tdDesc || existingDetail.TitleDescriptionSection?.description || "",
      };
    }

    // ✅ Services Section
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

    // ✅ Why Section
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

    // ✅ SubCategory Update
    if (subCategory && mongoose.Types.ObjectId.isValid(subCategory))
      updateData.subCategory = subCategory;

    const detail = await TechnologyDetail.findByIdAndUpdate(req.params.id, updateData, { new: true });
    res.json(detail);
  } catch (err) {
    console.error("❌ Update Error:", err);
    res.status(500).json({ message: err.message });
  }
};


export const deleteDetail = async (req, res) => {
  try {
    await TechnologyDetail.findByIdAndDelete(req.params.id);
    res.json({ message: "Detail deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ---------------- USER SIDE ----------------

export const getAllDetails = async (req, res) => {
  try {
    const details = await TechnologyDetail.find().populate({ path: "subCategory", populate: "category" });
    res.json(details);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getDetailBySubCategorySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const subCategory = await TechnologySubCategory.findOne({ slug });
    if (!subCategory) return res.status(404).json({ message: "SubCategory not found" });

    const detail = await TechnologyDetail.findOne({ subCategory: subCategory._id });
    if (!detail) return res.status(404).json({ message: "Detail not found" });

    res.json(detail);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};




// -------------------- PUBLIC MENU ENDPOINT --------------------
export const getMenuStructure = async (req, res) => {
  try {
    const categories = await TechnologyCategory.find();

    // Fetch all subcategories under each category
    const menu = await Promise.all(
      categories.map(async (cat) => {
        const subcategories = await TechnologySubCategory.find({ category: cat._id });
        return {
          _id: cat._id,
          name: cat.name,
          subcategories: subcategories.map((sub) => ({
            _id: sub._id,
            name: sub.name,
            slug: sub.slug,
          })),
        };
      })
    );

    res.status(200).json(menu);
  } catch (error) {
    console.error("❌ Error fetching menu:", error);
    res.status(500).json({ message: "Failed to fetch menu", error: error.message });
  }
};

