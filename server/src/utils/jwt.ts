import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function generateAccessToken(userId: string) {
	return jwt.sign(
		{
			sub: userId,
		},
		env.JWT_SECRET as string,
		{
			expiresIn: env.JWT_EXPIRES_IN,
		} as jwt.SignOptions,
	);
}
