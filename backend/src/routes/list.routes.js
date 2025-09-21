import express from "express";
import { protect, adminOnly } from "../middlewares/auth.middleware.js";
import { myAssignments, assignmentsByAgent, assignmentsByUpload } from "../controllers/list.controller.js";
const router = express.Router();

router.get("/me", protect, myAssignments);
router.get("/agent/:agentId", protect, adminOnly, assignmentsByAgent);
router.get("/upload/:uploadId", protect, adminOnly, assignmentsByUpload);

export default router;
