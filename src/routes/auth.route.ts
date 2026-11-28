import express from "express";
import {
  getUser,
  loginUser,
  registerUser,
} from "../controllers/auth.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";
import type { AuthRequest } from "../types/auth-request.types.js";
import { checkRole } from "../middlewares/role.middleware.ts";

const router = express.Router();

// POST /api/auth/register
router.get("/verify-token", verifyToken, (req, res) => {
  res.json({ message: "Token verified", user: (req as AuthRequest).user });
});
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/admin", verifyToken, checkRole(["admin"]), (req, res) => {
  res.json({ message: "Admin access", user: (req as AuthRequest).user });
});
router.get("/user/:userId", verifyToken, getUser);

export default router;
