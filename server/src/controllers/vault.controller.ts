import { NextFunction, Response } from "express";

import { vaultService } from "../services/vault.services.js";
import { AuthenticatedRequest } from "../types/authenticated-request.js";

class VaultController {
	async create(req: AuthenticatedRequest, res: Response, next: NextFunction) {
		try {
			const { name } = req.body;

			const vault = await vaultService.create(req.user.id, name);

			res.status(201).json(vault);
		} catch (error) {
			next(error);
		}
	}

	async getAll(req: AuthenticatedRequest, res: Response, next: NextFunction) {
		try {
			const vaults = await vaultService.getAll(req.user.id);

			res.json(vaults);
		} catch (error) {
			next(error);
		}
	}
}

export const vaultController = new VaultController();
