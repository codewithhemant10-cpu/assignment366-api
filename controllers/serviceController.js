// import Service from "../models/Service.js";
// import cloudinary from "../utils/cloudinary.js";
// import Subcategory from "../models/Subcategory.js";


// // 🔹 Create new service (Admin only)
// export const createService = async (req, res) => {
//   try {
//     const {
//       title,
//       department,
//       subcategory,
//       descriptions1,
//       learnPoints,
//       descriptions2,
//       happyClients,
//       assignmentsDelivered,
//       rating,
//       status,
//     } = req.body;

//     if (!req.file) {
//       return res.status(400).json({ message: "Icon image is required" });
//     }

//     // ⭐ Upload icon to Cloudinary
//     const uploadedIcon = await cloudinary.uploader.upload(req.file.path, {
//       folder: "services",
//     });

//     const service = new Service({
//       title,
//       department,
//       subcategory,
//       icon: {
//         url: uploadedIcon.secure_url,
//         public_id: uploadedIcon.public_id,
//       },
//       descriptions1,
//       learnPoints,
//       descriptions2,
//       stats: {
//         happyClients: Number(happyClients) || 0,
//         assignmentsDelivered: Number(assignmentsDelivered) || 0,
//         rating: Number(rating) || 0,
//       },
//       status,
//     });

//     await service.save();
//     res.status(201).json({ message: "Service created successfully", service });
//   } catch (error) {
//     console.error("❌ Error creating service:", error.message);
//     res.status(500).json({ message: "Server error while creating service", error: error.message });
//   }
// };

// // 🔹 Get all services (Admin) - ⭐ POPULATE SUBCATEGORY
// export const getAllServicesAdmin = async (req, res) => {
//   try {
//     const services = await Service.find()
//       .populate("department", "title")
//       .populate("subcategory", "title") // ⭐ ADD THIS
//       .sort({ createdAt: -1 });

//     res.json(services);
//   } catch (error) {
//     console.error("❌ Error fetching services:", error);
//     res.status(500).json({ message: "Server error while fetching services" });
//   }
// };

// // 🔹 Get all active services (Public) - ⭐ POPULATE SUBCATEGORY
// export const getAllServices = async (req, res) => {
//   try {
//     const services = await Service.find({ status: "active" })
//       .populate("department", "title")
//       .populate("subcategory", "title") // ⭐ ADD THIS
//       .sort({ createdAt: -1 });

//     res.json(services);
//   } catch (error) {
//     console.error("❌ Error fetching services:", error);
//     res.status(500).json({ message: "Server error while fetching services" });
//   }
// };

// // 🔹 Get single service by slug - ⭐ POPULATE SUBCATEGORY
// export const getServiceBySlug = async (req, res) => {
//   try {
//     const service = await Service.findOne({ slug: req.params.slug })
//       .populate("department", "title")
//       .populate("subcategory", "title"); // ⭐ ADD THIS

//     if (!service)
//       return res.status(404).json({ message: "Service not found" });

//     res.json(service);
//   } catch (error) {
//     console.error("❌ Error fetching service:", error);
//     res.status(500).json({ message: "Server error while fetching service" });
//   }
// };

// // 🔹 Update service (Admin only)
// export const updateService = async (req, res) => {
//   try {
//     const {
//       title,
//       department,
//       subcategory,
//       descriptions1,
//       learnPoints,
//       descriptions2,
//       happyClients,
//       assignmentsDelivered,
//       rating,
//       status,
//     } = req.body;

//     const service = await Service.findById(req.params.id);
//     if (!service) return res.status(404).json({ message: "Service not found" });

//     // ⭐ If new icon uploaded → delete old + upload new
//     if (req.file) {
//       if (service.icon?.public_id) {
//         await cloudinary.uploader.destroy(service.icon.public_id);
//       }

//       const uploadNew = await cloudinary.uploader.upload(req.file.path, {
//         folder: "services",
//       });

//       service.icon = {
//         url: uploadNew.secure_url,
//         public_id: uploadNew.public_id,
//       };
//     }

//     service.title = title || service.title;
//     service.department = department || service.department;
//     service.subcategory = subcategory || service.subcategory;

//     service.descriptions1 = descriptions1 || service.descriptions1;
//     service.learnPoints = learnPoints || service.learnPoints;
//     service.descriptions2 = descriptions2 || service.descriptions2;

//     service.stats = {
//       happyClients: Number(happyClients) || service.stats.happyClients,
//       assignmentsDelivered:
//         Number(assignmentsDelivered) || service.stats.assignmentsDelivered,
//       rating: Number(rating) || service.stats.rating,
//     };

//     service.status = status || service.status;

//     await service.save();
//     res.json({ message: "Service updated successfully", service });
//   } catch (error) {
//     console.error("❌ Error updating service:", error.message);
//     res.status(500).json({ message: "Server error while updating service", error: error.message });
//   }
// };

// // 🔹 Delete service (Admin only)
// export const deleteService = async (req, res) => {
//   try {
//     const service = await Service.findById(req.params.id);
//     if (!service) return res.status(404).json({ message: "Service not found" });

//     // Delete image from Cloudinary
//     if (service.icon?.public_id) {
//       await cloudinary.uploader.destroy(service.icon.public_id);
//     }

//     await service.deleteOne();
//     res.json({ message: "Service deleted successfully" });
//   } catch (error) {
//     console.error("❌ Error deleting service:", error);
//     res.status(500).json({ message: "Server error while deleting service" });
//   }
// };

// // 🔹 Toggle status (Admin only)
// export const updateServiceStatus = async (req, res) => {
//   try {
//     const { status } = req.body;

//     const service = await Service.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     );

//     if (!service)
//       return res.status(404).json({ message: "Service not found" });

//     res.json({ message: "Status updated successfully", service });
//   } catch (error) {
//     console.error("❌ Error updating status:", error);
//     res.status(500).json({ message: "Server error while updating status" });
//   }
// };



import Service from "../models/Service.js";
import cloudinary from "../utils/cloudinary.js";
import Subcategory from "../models/Subcategory.js";

// ─────────────────────────────────────────────
// 🔹 Create new service (Admin only)
// ─────────────────────────────────────────────
export const createService = async (req, res) => {
  try {
    const {
      title,
      department,
      subcategory,
      descriptions1,
      learnPoints,
      descriptions2,
      faqs,
      happyClients,
      assignmentsDelivered,
      rating,
      status,
    } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Icon image is required" });
    }

    // ⭐ Parse FAQs — sent as JSON string from multipart/form-data
    let parsedFaqs = [];
    if (faqs) {
      try {
        parsedFaqs = JSON.parse(faqs);
      } catch {
        return res.status(400).json({ message: "Invalid FAQs format. Must be a JSON string." });
      }
    }

    // ⭐ Upload icon to Cloudinary
    const uploadedIcon = await cloudinary.uploader.upload(req.file.path, {
      folder: "services",
    });

    const service = new Service({
      title,
      department,
      subcategory,
      icon: {
        url: uploadedIcon.secure_url,
        public_id: uploadedIcon.public_id,
      },
      descriptions1,
      learnPoints,
      descriptions2,
      faqs: parsedFaqs,
      stats: {
        happyClients:         Number(happyClients)         || 0,
        assignmentsDelivered: Number(assignmentsDelivered) || 0,
        rating:               Number(rating)               || 0,
      },
      status,
    });

    await service.save();
    res.status(201).json({ message: "Service created successfully", service });
  } catch (error) {
    console.error("❌ Error creating service:", error.message);
    res.status(500).json({ message: "Server error while creating service", error: error.message });
  }
};

// ─────────────────────────────────────────────
// 🔹 Get all services (Admin)
// ─────────────────────────────────────────────
export const getAllServicesAdmin = async (req, res) => {
  try {
    const services = await Service.find()
      .populate("department", "title")
      .populate("subcategory", "title")
      .sort({ createdAt: -1 });

    res.json(services);
  } catch (error) {
    console.error("❌ Error fetching services:", error);
    res.status(500).json({ message: "Server error while fetching services" });
  }
};

// ─────────────────────────────────────────────
// 🔹 Get all active services (Public)
// ─────────────────────────────────────────────
export const getAllServices = async (req, res) => {
  try {
    const services = await Service.find({ status: "active" })
      .populate("department", "title")
      .populate("subcategory", "title")
      .sort({ createdAt: -1 });

    res.json(services);
  } catch (error) {
    console.error("❌ Error fetching services:", error);
    res.status(500).json({ message: "Server error while fetching services" });
  }
};

// ─────────────────────────────────────────────
// 🔹 Get single service by slug (Public)
// ─────────────────────────────────────────────
export const getServiceBySlug = async (req, res) => {
  try {
    const service = await Service.findOne({ slug: req.params.slug })
      .populate("department", "title")
      .populate("subcategory", "title");

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json(service);
  } catch (error) {
    console.error("❌ Error fetching service:", error);
    res.status(500).json({ message: "Server error while fetching service" });
  }
};

// ─────────────────────────────────────────────
// 🔹 Update service (Admin only)
// ─────────────────────────────────────────────
export const updateService = async (req, res) => {
  try {
    const {
      title,
      department,
      subcategory,
      descriptions1,
      learnPoints,
      descriptions2,
      faqs,
      happyClients,
      assignmentsDelivered,
      rating,
      status,
    } = req.body;

    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    // ⭐ If new icon uploaded → delete old + upload new
    if (req.file) {
      if (service.icon?.public_id) {
        await cloudinary.uploader.destroy(service.icon.public_id);
      }
      const uploadNew = await cloudinary.uploader.upload(req.file.path, {
        folder: "services",
      });
      service.icon = {
        url: uploadNew.secure_url,
        public_id: uploadNew.public_id,
      };
    }

    // ⭐ Parse FAQs — sent as JSON string from multipart/form-data
    if (faqs !== undefined) {
      try {
        service.faqs = JSON.parse(faqs);
      } catch {
        return res.status(400).json({ message: "Invalid FAQs format. Must be a JSON string." });
      }
    }

    service.title        = title        || service.title;
    service.department   = department   || service.department;
    service.subcategory  = subcategory  || service.subcategory;
    service.descriptions1 = descriptions1 || service.descriptions1;
    service.learnPoints   = learnPoints   || service.learnPoints;
    service.descriptions2 = descriptions2 || service.descriptions2;

    service.stats = {
      happyClients:         Number(happyClients)         || service.stats.happyClients,
      assignmentsDelivered: Number(assignmentsDelivered) || service.stats.assignmentsDelivered,
      rating:               Number(rating)               || service.stats.rating,
    };

    service.status = status || service.status;

    await service.save();
    res.json({ message: "Service updated successfully", service });
  } catch (error) {
    console.error("❌ Error updating service:", error.message);
    res.status(500).json({ message: "Server error while updating service", error: error.message });
  }
};

// ─────────────────────────────────────────────
// 🔹 Delete service (Admin only)
// ─────────────────────────────────────────────
export const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    if (service.icon?.public_id) {
      await cloudinary.uploader.destroy(service.icon.public_id);
    }

    await service.deleteOne();
    res.json({ message: "Service deleted successfully" });
  } catch (error) {
    console.error("❌ Error deleting service:", error);
    res.status(500).json({ message: "Server error while deleting service" });
  }
};

// ─────────────────────────────────────────────
// 🔹 Toggle status (Admin only)
// ─────────────────────────────────────────────
export const updateServiceStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const service = await Service.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!service) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json({ message: "Status updated successfully", service });
  } catch (error) {
    console.error("❌ Error updating status:", error);
    res.status(500).json({ message: "Server error while updating status" });
  }
};
