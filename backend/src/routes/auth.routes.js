import express from "express";
import { register, login } from "../controllers/auth.controller.js";
const router = express.Router();

router.post("/register", register);
router.post("/login", login);
// logout is a client-side token deletion; could implement token blacklist if required

export default router;
