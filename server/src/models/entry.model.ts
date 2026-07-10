import mongoose, { Schema } from "mongoose";

const entrySchema = new Schema(
	{
		vaultId: {
			type: Schema.Types.ObjectId,
			ref: "Vault",
			required: true,
			index: true,
		},
		cipherText: {
			type: String,
			required: [true, "Cipher text is required"],
		},
		iv: {
			type: String,
			required: [true, "IV is required"],
		},
	},
	{
		timestamps: true,
	},
);

export const Entry = mongoose.model("Entry", entrySchema);
