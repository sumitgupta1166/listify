import asyncHandler from "express-async-handler";
import AssignedItem from "../models/assignedItem.js";

// Agent view own lists (paginated)
export const myAssignments = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 50;
  const skip = (page - 1) * limit;

  const query = { agent: req.user._id };
  if (req.query.status) query.status = req.query.status;

  const total = await AssignedItem.countDocuments(query);
  const items = await AssignedItem.find(query).populate("upload", "cloudinaryUrl originalName").sort({ createdAt: -1 }).skip(skip).limit(limit);

  res.json({ page, limit, total, data: items });
});

// Admin: get assignments by agentId
export const assignmentsByAgent = asyncHandler(async (req, res) => {
  const agentId = req.params.agentId;
  const items = await AssignedItem.find({ agent: agentId }).populate("upload", "cloudinaryUrl originalName").sort({ createdAt: -1 });
  res.json(items);
});

// Admin: get assignments by upload
export const assignmentsByUpload = asyncHandler(async (req, res) => {
  const uploadId = req.params.uploadId;
  const items = await AssignedItem.find({ upload: uploadId }).populate("agent", "name email phone").sort({ createdAt: -1 });
  res.json(items);
});
