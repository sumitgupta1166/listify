import express from "express";
import { protect, adminOnly } from "../middlewares/auth.middleware.js";
import { uploadAndDistribute } from "../controllers/upload.controller.js";
import { upload } from "../middlewares/multer.middleware.js";
const router = express.Router();

router.post("/", protect, adminOnly, upload.single("file"), uploadAndDistribute);

export default router;
