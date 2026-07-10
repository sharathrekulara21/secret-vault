import { CreateEntryDto } from "../dto/createEntry.dto.js";
import { Entry } from "../models/entry.model.js";

export class EntryRepository {
	create(dto: CreateEntryDto) {
		return Entry.create(dto);
	}

	findByVaultId(vaultId: string) {
		return Entry.find({ vaultId });
	}

	findById(id: string) {
		return Entry.findById(id);
	}

	delete(id: string) {
		return Entry.findByIdAndDelete(id);
	}
}

export const entryRepository = new EntryRepository();
