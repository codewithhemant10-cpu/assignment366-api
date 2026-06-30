import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    originalName: { type: String },
    fileName:     { type: String },
    filePath:     { type: String },
    mimeType:     { type: String },
    size:         { type: Number },
  },
  { _id: false }
);

const dissertationFormSchema = new mongoose.Schema(
  {
    name: {
      type:     String,
      required: [true, "Name is required"],
      trim:     true,
    },
    email: {
      type:      String,
      required:  [true, "Email is required"],
      trim:      true,
      lowercase: true,
    },
    number: {
      type:     String,
      required: [true, "Phone number is required"],
      trim:     true,
    },
    subject: {
      type:    String,
      trim:    true,
      default: "",
    },
    message: {
      type:    String,
      trim:    true,
      default: "",
    },
    files: [fileSchema],

    // ── Meeting Fields ──
    wantMeeting: {
      type:    String,
      enum:    ["yes", "no"],
      default: "no",
    },
    meetingDate: {
      type:    String,
      default: "",
    },
    meetingTime: {
      type:    String,
      default: "",
    },
    meetingType: {
      type:    String,
      enum:    ["Google Meet", "Zoom", "WhatsApp Call", "Phone Call", ""],
      default: "",
    },
    meetingStatus: {
      type:    String,
      enum:    ["pending", "confirmed", "cancelled", "completed"],
      default: "pending",
    },
  },
  {
    timestamps: true,
  }
);

const DissertationForm = mongoose.model("DissertationForm", dissertationFormSchema);

export default DissertationForm;