import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

import { env } from "../config/env.js";
import { AuthenticatedRequest } from "../types/authenticated-request.js";

export function authMiddleware(
	req: Request,
	res: Response,
	next: NextFunction,
) {
	try {
		const authHeader = req.headers.authorization;

		if (!authHeader?.startsWith("Bearer ")) {
			return res.status(401).json({
				message: "Unauthorized",
			});
		}

		const token = authHeader.split(" ")[1];

		const payload = jwt.verify(token, env.JWT_SECRET) as {
			sub: string;
		};

		(req as AuthenticatedRequest).user = {
			id: payload.sub,
		};

		next();
	} catch {
		return res.status(401).json({
			message: "Unauthorized",
		});
	}
}
