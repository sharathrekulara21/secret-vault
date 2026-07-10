import { vaultRepository } from "../repositories/vault.repository.js";

export class VaultService {
	async create(userId: string, name: string) {
		return vaultRepository.create({
			userId,
			name: name.trim(),
		});
	}

	async getAll(userId: string) {
		return vaultRepository.findByUserId(userId);
	}
}

export const vaultService = new VaultService();
