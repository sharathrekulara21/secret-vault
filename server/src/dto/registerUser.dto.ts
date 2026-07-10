export interface RegisterUserDto {
	email: string;
	passwordHash: string;
	encryptionSalt: string;
}
