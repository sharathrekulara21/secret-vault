import { CreateVaultDto } from "../dto/createVault.dto.js";
import { Vault } from "../models/vault.model.js";

export class VaultRepository {
	create(dto: CreateVaultDto) {
		return Vault.create(dto);
	}

	findByUserId(userId: string) {
		return Vault.find({ userId });
	}

	findById(id: string) {
		return Vault.findById(id);
	}
}

export const vaultRepository = new VaultRepository();
