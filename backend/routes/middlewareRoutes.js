import { Router } from "express";
import authMiddleware from "./middlewareRoutesFunc/authMiddleware.js";
import refereshToken from "../functions/refereshToken.js";

const router = Router();

router.post("/refereshToken", refereshToken);

router.get("/", authMiddleware, (req, res) => {
  res.json({ message: `Welcome ${req.user.email}` });
});

export default router;
