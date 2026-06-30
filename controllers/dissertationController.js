import DissertationForm from "../models/DissertationForm.js";
import fs   from "fs";
import path from "path";

// ── POST /api/dissertation ──
export const createDissertation = async (req, res) => {
  try {
    const {
      name, email, number, subject, message,
      wantMeeting, meetingDate, meetingTime, meetingType,
    } = req.body;

    if (!name || !email || !number) {
      if (req.files?.length) {
        req.files.forEach((file) => {
          if (fs.existsSync(file.path)) fs.unlinkSync(file.path);
        });
      }
      return res.status(400).json({
        success: false,
        message: "Name, Email aur Phone Number required hain.",
      });
    }

    // Meeting validation - agar wantMeeting=yes to date/time/type zaroori
    if (wantMeeting === "yes" && (!meetingDate || !meetingTime || !meetingType)) {
      return res.status(400).json({
        success: false,
        message: "Meeting ke liye Date, Time aur Type required hain.",
      });
    }

    const uploadedFiles =
      req.files?.map((file) => ({
        originalName: file.originalname,
        fileName:     file.filename,
        filePath:     `/uploads/dissertation/${file.filename}`,
        mimeType:     file.mimetype,
        size:         file.size,
      })) || [];

    const dissertation = await DissertationForm.create({
      name,
      email,
      number,
      subject:     subject     || "",
      message:     message     || "",
      files:       uploadedFiles,
      wantMeeting: wantMeeting || "no",
      meetingDate: wantMeeting === "yes" ? (meetingDate || "") : "",
      meetingTime: wantMeeting === "yes" ? (meetingTime || "") : "",
      meetingType: wantMeeting === "yes" ? (meetingType || "") : "",
      meetingStatus: "pending",
    });

    return res.status(201).json({
      success: true,
      message: "Enquiry submitted successfully! We will contact you soon.",
      data:    dissertation,
    });
  } catch (error) {
    console.error("createDissertation Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error. Please try again later.",
      error:   error.message,
    });
  }
};

// ── GET /api/dissertation ──
export const getDissertations = async (req, res) => {
  try {
    const dissertations = await DissertationForm.find().sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count:   dissertations.length,
      data:    dissertations,
    });
  } catch (error) {
    console.error("getDissertations Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching enquiries.",
      error:   error.message,
    });
  }
};

// ── PATCH /api/dissertation/:id/meeting-status ──
export const updateMeetingStatus = async (req, res) => {
  try {
    const { meetingStatus } = req.body;
    const allowed = ["pending", "confirmed", "cancelled", "completed"];

    if (!allowed.includes(meetingStatus)) {
      return res.status(400).json({
        success: false,
        message: `meetingStatus must be one of: ${allowed.join(", ")}`,
      });
    }

    const updated = await DissertationForm.findByIdAndUpdate(
      req.params.id,
      { meetingStatus },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ success: false, message: "Enquiry not found." });
    }

    return res.status(200).json({
      success: true,
      message: "Meeting status updated.",
      data:    updated,
    });
  } catch (error) {
    console.error("updateMeetingStatus Error:", error);
    return res.status(500).json({
      success: false,
      message: "Server error.",
      error:   error.message,
    });
  }
};

// ── DELETE /api/dissertation/:id ──
export const deleteDissertation = async (req, res) => {
  try {
    const dissertation = await DissertationForm.findById(req.params.id);

    if (!dissertation) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found. Please check the ID.",
      });
    }

    if (dissertation.files?.length > 0) {
      dissertation.files.forEach((file) => {
        const fullPath = path.join(
          process.cwd(),
          "uploads",
          "dissertation",
          file.fileName
        );
        if (fs.existsSync(fullPath)) {
          fs.unlinkSync(fullPath);
        }
      });
    }

    await DissertationForm.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Enquiry and its files have been deleted successfully.",
    });
  } catch (error) {
    console.error("deleteDissertation Error:", error);
    return res.status(500).json({
      success: false,
      message: "An error occurred while deleting.",
      error:   error.message,
    });
  }
};