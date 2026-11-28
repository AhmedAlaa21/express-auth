import type { Request, Response, NextFunction } from "express";
import type { AuthRequest } from "../types/auth-request.types.js";

export const checkRole = (role: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!role.includes(req.user.role)) {
      return res.status(403).json({ message: "Forbidden" });
    }
    next();
  };
};
