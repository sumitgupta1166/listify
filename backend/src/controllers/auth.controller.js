import asyncHandler from "express-async-handler";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES || "7d" });
};

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, role } = req.body;
  if (!name || !email || !password) return res.status(400).json({ message: "Missing required fields" });
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return res.status(400).json({ message: "User already exists" });
  const user = await User.create({ name, email, password, phone, role: role ?? "agent" });
  res.status(201).json({
    id: user._id, name: user.name, email: user.email, role: user.role,
    token: generateToken(user._id)
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: "Missing credentials" });
  const user = await User.findOne({ email: email.toLowerCase() });
  if (user && await user.matchPassword(password)) {
    return res.json({
      id: user._id, name: user.name, email: user.email, role: user.role,
      token: generateToken(user._id)
    });
  }
  res.status(401).json({ message: "Invalid credentials" });
});
