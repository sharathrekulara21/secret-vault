import { RequestHandler, Router } from "express";

import { authMiddleware } from "../middleware/auth.middleware.js";
import { vaultController } from "../controllers/vault.controller.js";

const router = Router();

router.use(authMiddleware);

router.post(
	"/",
	vaultController.create.bind(vaultController) as RequestHandler,
);
router.get("/", vaultController.getAll.bind(vaultController) as RequestHandler);

export default router;
