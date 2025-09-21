import express from "express";
import { protect, adminOnly } from "../middlewares/auth.middleware.js";
import { createAgent, listAgents, getAgent, updateAgent, deleteAgent } from "../controllers/agent.controller.js";
const router = express.Router();

router.use(protect, adminOnly); // only admin can access agent routes
router.post("/", createAgent);
router.get("/", listAgents);
router.get("/:id", getAgent);
router.put("/:id", updateAgent);
router.delete("/:id", deleteAgent);

export default router;
