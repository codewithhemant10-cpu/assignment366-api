import TeamMember from "../models/TeamMember.js";
import fs from "fs";
import path from "path";

// Get all team members (public)
export const getTeamMembers = async (req, res) => {
  try {
    const members = await TeamMember.find().sort({ createdAt: -1 });
    res.json(members);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Create a new team member (admin)
export const createTeamMember = async (req, res) => {
  try {
    const { name, position, socials } = req.body;
    let image = null;

    if (req.file) {
      image = req.file.filename;
    }

    const member = new TeamMember({
      name,
      position,
      image,
      socials: socials ? JSON.parse(socials) : {},
    });

    await member.save();
    res.status(201).json(member);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update a team member (admin)
export const updateTeamMember = async (req, res) => {
  try {
    const member = await TeamMember.findById(req.params.id);
    if (!member) return res.status(404).json({ message: "Member not found" });

    const { name, position, socials } = req.body;

    member.name = name || member.name;
    member.position = position || member.position;
    if (req.file) {
      // Delete old image if exists
      if (member.image) {
        fs.unlinkSync(path.join("uploads", member.image));
      }
      member.image = req.file.filename;
    }
    if (socials) member.socials = JSON.parse(socials);

    await member.save();
    res.json(member);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete a team member (admin)
export const deleteTeamMember = async (req, res) => {
  try {
    const member = await TeamMember.findById(req.params.id);
    if (!member) return res.status(404).json({ message: "Member not found" });

    if (member.image) {
      fs.unlinkSync(path.join("uploads", member.image));
    }

    await member.deleteOne();
    res.json({ message: "Member deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
