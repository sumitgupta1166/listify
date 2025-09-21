import asyncHandler from "express-async-handler";
import fs from "fs";
import path from "path";
import Upload from "../models/upload.model.js";
import AssignedItem from "../models/assignedItem.js";
import User from "../models/user.model.js";
import { parseFile, validateRows } from "../utils/parser.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";

// Helper to escape regex if needed (not used because we distribute directly)
const distributeItems = (rows, agents) => {
  const m = agents.length;
  const n = rows.length;
  const base = Math.floor(n / m);
  let rem = n % m;
  const result = [];
  let idx = 0;
  for (let i=0;i<m;i++){
    const cnt = base + (rem > 0 ? 1 : 0);
    if (rem>0) rem--;
    const slice = rows.slice(idx, idx + cnt);
    result.push({ agentId: agents[i]._id, items: slice });
    idx += cnt;
  }
  return result;
};

export const uploadAndDistribute = asyncHandler(async (req, res) => {
  // req.file from multer
  if (!req.file) return res.status(400).json({ message: "File missing" });

  // parse file
  const filePath = req.file.path;
  const mime = req.file.mimetype;
  let rows;
  try {
    rows = await parseFile(filePath, mime);
  } catch (err) {
    return res.status(400).json({ message: "Failed to parse file", error: err.message });
  }

  const validation = validateRows(rows);
  if (!validation.valid) {
    return res.status(400).json({ message: validation.message });
  }
  const normalizedRows = validation.rows;

  // pick agents: either provided via body.agentIds or first 5 agents
  let agentIds = req.body.agentIds ? JSON.parse(req.body.agentIds) : null;
  let agents;
  if (agentIds && agentIds.length > 0) {
    agents = await User.find({ _id: { $in: agentIds }, role: "agent", active: true }).limit(100);
  } else {
    agents = await User.find({ role: "agent", active: true }).limit(5);
  }
  // if less than 1 agent -> error
  if (!agents || agents.length === 0) return res.status(400).json({ message: "No agents available for distribution" });

  // If there are more than 5 agents loaded but spec demands 5, limit to 5
  if (agents.length > 5) agents = agents.slice(0,5);

  // Distribute
  const distribution = distributeItems(normalizedRows, agents);

  // Save Upload metadata and upload file to cloudinary
  const cloudResp = await uploadOnCloudinary(path.resolve(filePath));
  const uploadDoc = await Upload.create({
    originalName: req.file.originalname,
    filename: req.file.filename,
    mimeType: req.file.mimetype,
    size: req.file.size,
    cloudinaryUrl: cloudResp?.secure_url ?? null,
    uploadedBy: req.user._id,
    agentIds: agents.map(a => a._id),
    itemsCount: normalizedRows.length
  });

  // Create AssignedItem docs
  const created = [];
  for (const group of distribution) {
    const agentId = group.agentId;
    const items = group.items;
    for (const item of items) {
      const doc = await AssignedItem.create({
        firstName: item.firstName,
        phone: item.phone,
        notes: item.notes,
        agent: agentId,
        upload: uploadDoc._id
      });
      created.push(doc);
    }
  }

  res.status(201).json({
    message: "File uploaded and items distributed",
    upload: uploadDoc,
    assignedCount: created.length
  });
});
