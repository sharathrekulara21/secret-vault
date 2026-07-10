import { userRepository } from "../repositories/user.repository.js";
import argon2 from "argon2";
import crypto from "node:crypto";
import { generateAccessToken } from "../utils/jwt.js";
import { vaultRepository } from "../repositories/vault.repository.js";

export class AuthService {
	// 1. Added 'async' keyword to the method
	async register(email: string, password: string) {
		email = email.trim().toLowerCase();

		// 2. Added 'await' to resolve the database promise
		const isExisting = await userRepository.findByEmail(email);

		if (isExisting) {
			// 3. Throw a clean error if the user is already registered
			throw new Error("Email already registered");
		}

		const salt = crypto.randomBytes(32).toString("hex");
		const hashedPassword = await argon2.hash(password);

		const newUser = await userRepository.create({
			email: email,
			passwordHash: hashedPassword,
			encryptionSalt: salt,
		});

		await vaultRepository.create({
			userId: newUser.id,
			name: "Personal",
		});

		return { id: newUser._id, email: newUser.email };
	}

	async login(email: string, password: string) {
		email = email.trim().toLowerCase();

		const user = await userRepository.findByEmailWithPassword(email);

		if (!user) {
			throw new Error("Invalid email or password.");
		}

		const isValid = await argon2.verify(user.passwordHash, password);

		if (!isValid) {
			throw new Error("Invalid email or password.");
		}

		const accessToken = generateAccessToken(user.id);

		return {
			accessToken,
			user: {
				id: user.id,
				email: user.email,
			},
		};
	}

	async me(userId: string) {
		const user = await userRepository.findById(userId);

		if (!user) {
			throw new Error("User not found.");
		}

		return {
			id: user.id,
			email: user.email,
		};
	}
}
