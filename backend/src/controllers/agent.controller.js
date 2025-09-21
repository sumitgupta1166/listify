import asyncHandler from "express-async-handler";
import User from "../models/user.model.js";

// Create agent
export const createAgent = asyncHandler(async (req, res) => {
  const { name, email, phone, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: "Missing fields" });
  const exists = await User.findOne({ email });
  if (exists) return res.status(400).json({ message: "Email already used" });
  const agent = await User.create({ name, email, phone, password, role: "agent" });
  res.status(201).json(agent);
});

// List agents
export const listAgents = asyncHandler(async (req, res) => {
  const agents = await User.find({ role: "agent" }).select("-password");
  res.json(agents);
});

// Get agent
export const getAgent = asyncHandler(async (req, res) => {
  const agent = await User.findById(req.params.id).select("-password");
  if (!agent) return res.status(404).json({ message: "Agent not found" });
  res.json(agent);
});

// Update agent
export const updateAgent = asyncHandler(async (req, res) => {
  const data = req.body;
  const agent = await User.findById(req.params.id);
  if (!agent) return res.status(404).json({ message: "Agent not found" });
  Object.assign(agent, data);
  await agent.save();
  res.json(agent);
});

// Delete agent
export const deleteAgent = asyncHandler(async (req, res) => {
  const agent = await User.findById(req.params.id);
  if (!agent) return res.status(404).json({ message: "Agent not found" });
  await agent.remove();
  res.json({ message: "Agent deleted" });
});
