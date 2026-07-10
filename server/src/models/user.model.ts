import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
	{
		email: {
			type: String,
			unique: true,
			lowercase: true,
			required: [true, "Email is required"],
			trim: true,
		},
		passwordHash: {
			type: String,
			required: [true, "Password is required"],
			select: false,
		},
		encryptionSalt: {
			type: String,
			required: true,
			select: false,
		},
	},
	{
		timestamps: true,
	},
);

export const User = mongoose.model("User", userSchema);
