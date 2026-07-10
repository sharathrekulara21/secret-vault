import { Request, Response, NextFunction } from "express";
import { AuthService } from "../services/auth.services.js";
import { AuthenticatedRequest } from "../types/authenticated-request.js";

class AuthController {
	private readonly authService = new AuthService();

	async register(req: Request, res: Response, next: NextFunction) {
		try {
			const { email, password } = req.body;

			const user = await this.authService.register(email, password);

			res.status(201).json({
				message: "User registered successfully.",
				data: {
					id: user.id,
					email: user.email,
				},
			});
		} catch (error) {
			next(error);
		}
	}

	async login(req: Request, res: Response, next: NextFunction) {
		try {
			const { email, password } = req.body;

			const result = await this.authService.login(email, password);

			res.status(200).json(result);
		} catch (error) {
			next(error);
		}
	}

	async me(req: AuthenticatedRequest, res: Response, next: NextFunction) {
		try {
			const user = await this.authService.me(req.user.id);

			res.json(user);
		} catch (error) {
			next(error);
		}
	}
}

export const authController = new AuthController();
