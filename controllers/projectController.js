import Project from "../models/ProjectModel.js";

// ---------------- PROJECT CRUD ----------------

// ✅ Create Project (Admin)
export const createProject = async (req, res) => {
  try {
    const { title, category, description } = req.body;

    if (!title || !category || !description) {
      return res.status(400).json({ message: "Title, Category & Description are required" });
    }

    const image = req.file ? req.file.filename : "";

    const newProject = new Project({
      title,
      category,
      description,
      image,
    });

    await newProject.save();
    res.status(201).json(newProject);
  } catch (err) {
    console.error("❌ Error creating project:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get All Projects (Public)
export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.status(200).json(projects);
  } catch (err) {
    console.error("❌ Error fetching projects:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get Project by ID (Public)
export const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });
    res.json(project);
  } catch (err) {
    console.error("❌ Error fetching project:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Update Project (Admin)
export const updateProject = async (req, res) => {
  try {
    const { title, category, description } = req.body;
    const image = req.file ? req.file.filename : undefined;

    const updateData = { title, category, description };
    if (image) updateData.image = image;

    const updatedProject = await Project.findByIdAndUpdate(req.params.id, updateData, { new: true });

    if (!updatedProject) return res.status(404).json({ message: "Project not found" });
    res.json(updatedProject);
  } catch (err) {
    console.error("❌ Error updating project:", err);
    res.status(500).json({ message: err.message });
  }
};

// ✅ Delete Project (Admin)
export const deleteProject = async (req, res) => {
  try {
    await Project.findByIdAndDelete(req.params.id);
    res.json({ message: "Project deleted successfully" });
  } catch (err) {
    console.error("❌ Error deleting project:", err);
    res.status(500).json({ message: err.message });
  }
};
