import { Router, RequestHandler } from "express";
import { authController } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/register", authController.register.bind(authController));
router.post("/login", authController.login.bind(authController));
router.get(
	"/me",
	authMiddleware,
	authController.me.bind(authController) as RequestHandler,
);

export default router;
