import mongoose, { Schema } from "mongoose";

const vaultSchema = new Schema(
	{
		userId: {
			type: Schema.Types.ObjectId,
			ref: "User",
			required: true,
			index: true,
		},
		name: {
			type: String,
			required: [true, "Vault name is required"],
			trim: true,
		},
	},
	{
		timestamps: true,
	},
);

export const Vault = mongoose.model("Vault", vaultSchema);
