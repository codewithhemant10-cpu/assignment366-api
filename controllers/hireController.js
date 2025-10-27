import mongoose from "mongoose";
import HireCategory from "../models/HireCategory.js";
import HireSubCategory from "../models/HireSubCategory.js";
import HireDetail from "../models/HireDetail.js";
import slugify from "slugify";

// ---------------- CATEGORY CRUD ----------------
export const createCategory = async (req, res) => {
  try {
    const category = new HireCategory(req.body);
    await category.save();
    res.status(201).json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getCategories = async (req, res) => {
  try {
    const categories = await HireCategory.find();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const updateCategory = async (req, res) => {
  try {
    const category = await HireCategory.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json(category);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    await HireCategory.findByIdAndDelete(req.params.id);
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
    const subCategory = new HireSubCategory({ name, category, slug });
    await subCategory.save();
    res.status(201).json(subCategory);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getSubCategories = async (req, res) => {
  try {
    const subs = await HireSubCategory.find().populate("category");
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
    const sub = await HireSubCategory.findByIdAndUpdate(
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
    await HireSubCategory.findByIdAndDelete(req.params.id);
    res.json({ message: "Subcategory deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Helper function to parse FormData arrays
const parseFormDataArray = (body, fieldPattern) => {
  const result = [];
  const keys = Object.keys(body).filter(key => key.startsWith(fieldPattern));
  
  // Extract indices
  const indices = new Set();
  keys.forEach(key => {
    const match = key.match(/\[(\d+)\]/);
    if (match) indices.add(parseInt(match[1]));
  });

  return Array.from(indices).sort((a, b) => a - b);
};

// ---------------- DETAILS CRUD ----------------
export const createDetail = async (req, res) => {
  try {
    console.log("📥 Full Request Body:", JSON.stringify(req.body, null, 2));
    console.log("📎 Files:", req.files);

    const { subCategory } = req.body;

    if (!subCategory || !mongoose.Types.ObjectId.isValid(subCategory)) {
      return res.status(400).json({ message: "Valid SubCategory is required" });
    }

    const existingSub = await HireSubCategory.findById(subCategory);
    if (!existingSub) return res.status(400).json({ message: "SubCategory not found" });

    // Check if data is already parsed (nested objects) or needs parsing (flat FormData)
    const isNestedData = typeof req.body.heroSection === 'object' && !Array.isArray(req.body.heroSection);

    let detailData;

    if (isNestedData) {
      // Data is already in nested format (from Axios with nested objects)
      console.log("✅ Detected nested object format");
      
      // Get Hero Icon
      const heroIconFile = req.files?.find(f => f.fieldname === "heroSection[icon]");
      
      // Process service cards to add icon filenames
      const servicesCards = (req.body.servicesSection?.cards || []).map((card, idx) => {
        const iconFile = req.files?.find(f => f.fieldname === `servicesSection[cards][${idx}][icon]`);
        return {
          title: card.title || "",
          description: card.description || "",
          icon: iconFile ? iconFile.filename : "",
        };
      });

      detailData = {
        subCategory,
        heroSection: {
          title: req.body.heroSection?.title || "",
          description: req.body.heroSection?.description || "",
          icon: heroIconFile ? heroIconFile.filename : "",
          features: req.body.heroSection?.features || [],
        },
        TitleDescriptionSection: {
          title: req.body.TitleDescriptionSection?.title || "",
          description: req.body.TitleDescriptionSection?.description || "",
        },
        servicesSection: {
          title: req.body.servicesSection?.title || "",
          cards: servicesCards,
        },
        whyChooseUsSection: {
          title: req.body.whyChooseUsSection?.title || "",
          points: req.body.whyChooseUsSection?.points || [],
        },
        benefitsSection: {
          title: req.body.benefitsSection?.title || "Benefits",
          points: req.body.benefitsSection?.points || [],
        },
        codeQualitySection: {
          title: req.body.codeQualitySection?.title || "How Our Developers Ensure Code Quality",
          cards: req.body.codeQualitySection?.cards || [],
        },
      };
    } else {
      // Data is in flat FormData format - parse it
      console.log("✅ Detected flat FormData format");
      
      // Parse Hero Features
      const heroFeatures = [];
      const heroFeatureIndices = parseFormDataArray(req.body, "heroSection[features][");
      
      heroFeatureIndices.forEach(idx => {
        const number = req.body[`heroSection[features][${idx}][number]`];
        const title = req.body[`heroSection[features][${idx}][title]`];
        const subtitle = req.body[`heroSection[features][${idx}][subtitle]`];
        
        if (number || title || subtitle) {
          heroFeatures.push({ number: number || "", title: title || "", subtitle: subtitle || "" });
        }
      });

      // Parse Services Cards
      const servicesCards = [];
      const serviceCardIndices = parseFormDataArray(req.body, "servicesSection[cards][");
      
      serviceCardIndices.forEach(idx => {
        const title = req.body[`servicesSection[cards][${idx}][title]`];
        const description = req.body[`servicesSection[cards][${idx}][description]`];
        const iconFile = req.files?.find(f => f.fieldname === `servicesSection[cards][${idx}][icon]`);
        
        if (title || description) {
          servicesCards.push({
            title: title || "",
            description: description || "",
            icon: iconFile ? iconFile.filename : "",
          });
        }
      });

      // Parse Why Choose Us Points
      const whyPoints = [];
      const whyPointIndices = parseFormDataArray(req.body, "whyChooseUsSection[points][");
      
      whyPointIndices.forEach(idx => {
        const heading = req.body[`whyChooseUsSection[points][${idx}][heading]`];
        const description = req.body[`whyChooseUsSection[points][${idx}][description]`];
        
        if (heading || description) {
          whyPoints.push({ heading: heading || "", description: description || "" });
        }
      });

      // Parse Benefits Points
      const benefitsPoints = [];
      const benefitIndices = parseFormDataArray(req.body, "benefitsSection[points][");
      
      benefitIndices.forEach(idx => {
        const point = req.body[`benefitsSection[points][${idx}]`];
        if (point && point.trim()) {
          benefitsPoints.push(point);
        }
      });

      // Parse Code Quality Cards
      const codeCards = [];
      const codeCardIndices = parseFormDataArray(req.body, "codeQualitySection[cards][");
      
      codeCardIndices.forEach(idx => {
        const header = req.body[`codeQualitySection[cards][${idx}][header]`];
        
        if (header) {
          const points = [];
          const pointIndices = parseFormDataArray(req.body, `codeQualitySection[cards][${idx}][points][`);
          
          pointIndices.forEach(pIdx => {
            const point = req.body[`codeQualitySection[cards][${idx}][points][${pIdx}]`];
            if (point && point.trim()) {
              points.push(point);
            }
          });
          
          codeCards.push({ header, points });
        }
      });

      // Get Hero Icon
      const heroIconFile = req.files?.find(f => f.fieldname === "heroSection[icon]");

      detailData = {
        subCategory,
        heroSection: {
          title: req.body["heroSection[title]"] || "",
          description: req.body["heroSection[description]"] || "",
          icon: heroIconFile ? heroIconFile.filename : "",
          features: heroFeatures,
        },
        TitleDescriptionSection: {
          title: req.body["TitleDescriptionSection[title]"] || "",
          description: req.body["TitleDescriptionSection[description]"] || "",
        },
        servicesSection: {
          title: req.body["servicesSection[title]"] || "",
          cards: servicesCards,
        },
        whyChooseUsSection: {
          title: req.body["whyChooseUsSection[title]"] || "",
          points: whyPoints,
        },
        benefitsSection: {
          title: req.body["benefitsSection[title]"] || "Benefits",
          points: benefitsPoints,
        },
        codeQualitySection: {
          title: req.body["codeQualitySection[title]"] || "How Our Developers Ensure Code Quality",
          cards: codeCards,
        },
      };
    }

    console.log("💾 Final Data to Save:", JSON.stringify(detailData, null, 2));

    const detail = new HireDetail(detailData);
    await detail.save();
    
    console.log("✅ Detail saved successfully:", detail._id);
    res.status(201).json(detail);
  } catch (err) {
    console.error("❌ Error creating detail:", err);
    res.status(500).json({ message: err.message });
  }
};

export const updateDetail = async (req, res) => {
  try {
    console.log("📝 Updating Detail ID:", req.params.id);
    console.log("📥 Request Body:", JSON.stringify(req.body, null, 2));
    console.log("📎 Files:", req.files);

    const existingDetail = await HireDetail.findById(req.params.id);
    if (!existingDetail) return res.status(404).json({ message: "Detail not found" });

    const { subCategory } = req.body;

    // Parse Hero Features
    const heroFeatures = [];
    const heroFeatureIndices = parseFormDataArray(req.body, "heroSection[features][");
    
    heroFeatureIndices.forEach(idx => {
      const number = req.body[`heroSection[features][${idx}][number]`];
      const title = req.body[`heroSection[features][${idx}][title]`];
      const subtitle = req.body[`heroSection[features][${idx}][subtitle]`];
      
      if (number || title || subtitle) {
        heroFeatures.push({ number: number || "", title: title || "", subtitle: subtitle || "" });
      }
    });

    // Parse Services Cards
    const servicesCards = [];
    const serviceCardIndices = parseFormDataArray(req.body, "servicesSection[cards][");
    
    serviceCardIndices.forEach(idx => {
      const title = req.body[`servicesSection[cards][${idx}][title]`];
      const description = req.body[`servicesSection[cards][${idx}][description]`];
      const iconFile = req.files?.find(f => f.fieldname === `servicesSection[cards][${idx}][icon]`);
      
      if (title || description) {
        servicesCards.push({
          title: title || "",
          description: description || "",
          icon: iconFile ? iconFile.filename : (existingDetail.servicesSection?.cards?.[idx]?.icon || ""),
        });
      }
    });

    // Parse Why Choose Us Points
    const whyPoints = [];
    const whyPointIndices = parseFormDataArray(req.body, "whyChooseUsSection[points][");
    
    whyPointIndices.forEach(idx => {
      const heading = req.body[`whyChooseUsSection[points][${idx}][heading]`];
      const description = req.body[`whyChooseUsSection[points][${idx}][description]`];
      
      if (heading || description) {
        whyPoints.push({ heading: heading || "", description: description || "" });
      }
    });

    // Parse Benefits Points
    const benefitsPoints = [];
    const benefitIndices = parseFormDataArray(req.body, "benefitsSection[points][");
    
    benefitIndices.forEach(idx => {
      const point = req.body[`benefitsSection[points][${idx}]`];
      if (point && point.trim()) {
        benefitsPoints.push(point);
      }
    });

    // Parse Code Quality Cards
    const codeCards = [];
    const codeCardIndices = parseFormDataArray(req.body, "codeQualitySection[cards][");
    
    codeCardIndices.forEach(idx => {
      const header = req.body[`codeQualitySection[cards][${idx}][header]`];
      
      if (header) {
        const points = [];
        const pointIndices = parseFormDataArray(req.body, `codeQualitySection[cards][${idx}][points][`);
        
        pointIndices.forEach(pIdx => {
          const point = req.body[`codeQualitySection[cards][${idx}][points][${pIdx}]`];
          if (point && point.trim()) {
            points.push(point);
          }
        });
        
        codeCards.push({ header, points });
      }
    });

    // Get Hero Icon
    const heroIconFile = req.files?.find(f => f.fieldname === "heroSection[icon]");

    const updateData = {
      subCategory: subCategory || existingDetail.subCategory,
      heroSection: {
        title: req.body["heroSection[title]"] || "",
        description: req.body["heroSection[description]"] || "",
        icon: heroIconFile ? heroIconFile.filename : existingDetail.heroSection?.icon || "",
        features: heroFeatures,
      },
      TitleDescriptionSection: {
        title: req.body["TitleDescriptionSection[title]"] || "",
        description: req.body["TitleDescriptionSection[description]"] || "",
      },
      servicesSection: {
        title: req.body["servicesSection[title]"] || "",
        cards: servicesCards,
      },
      whyChooseUsSection: {
        title: req.body["whyChooseUsSection[title]"] || "",
        points: whyPoints,
      },
      benefitsSection: {
        title: req.body["benefitsSection[title]"] || "Benefits",
        points: benefitsPoints,
      },
      codeQualitySection: {
        title: req.body["codeQualitySection[title]"] || "How Our Developers Ensure Code Quality",
        cards: codeCards,
      },
    };

    console.log("💾 Update Data:", JSON.stringify(updateData, null, 2));

    const detail = await HireDetail.findByIdAndUpdate(req.params.id, updateData, { new: true });
    console.log("✅ Detail updated successfully:", detail._id);
    res.json(detail);
  } catch (err) {
    console.error("❌ Update Error:", err);
    res.status(500).json({ message: err.message });
  }
};

export const deleteDetail = async (req, res) => {
  try {
    await HireDetail.findByIdAndDelete(req.params.id);
    res.json({ message: "Detail deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ---------------- USER SIDE ----------------
export const getAllDetails = async (req, res) => {
  try {
    const details = await HireDetail.find().populate({
      path: "subCategory",
      populate: "category",
    });
    res.json(details);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getDetailBySubCategorySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const subCategory = await HireSubCategory.findOne({ slug });
    if (!subCategory) return res.status(404).json({ message: "SubCategory not found" });

    const detail = await HireDetail.findOne({ subCategory: subCategory._id });
    if (!detail) return res.status(404).json({ message: "Detail not found" });

    res.json(detail);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// ---------------- PUBLIC MENU ----------------
export const getMenuStructure = async (req, res) => {
  try {
    const categories = await HireCategory.find();

    const menu = await Promise.all(
      categories.map(async (cat) => {
        const subcategories = await HireSubCategory.find({ category: cat._id });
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