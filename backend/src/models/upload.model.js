import mongoose from "mongoose";

const uploadSchema = new mongoose.Schema(
  {
    originalName: String,
    filename: String,
    mimeType: String,
    size: Number,
    cloudinaryUrl: String,
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    agentIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // agents used for distribution
    itemsCount: Number,
  },
  { timestamps: true }
);

const Upload = mongoose.model("Upload", uploadSchema);
export default Upload;
