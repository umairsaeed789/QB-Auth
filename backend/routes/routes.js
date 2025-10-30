import { Router } from "express";
import mainRoutes from "./mainRoutes.js";
import middlewareRoutes from "./middlewareRoutes.js";
import authRoutes from "./authRoutes.js";

const router = Router();

router.use("/api", mainRoutes);
router.use("/api", middlewareRoutes);
router.use("/api", authRoutes);

export default router;
