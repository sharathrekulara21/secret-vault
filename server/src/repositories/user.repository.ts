import { RegisterUserDto } from "../dto/registerUser.dto.js";
import { User } from "../models/user.model.js";

class UserRepository {
	create(dto: RegisterUserDto) {
		return User.create(dto);
	}

	findByEmail(email: string) {
		return User.findOne({ email });
	}

	findById(id: string) {
		return User.findById(id);
	}

	findByEmailWithPassword(email: string) {
		return User.findOne({ email }).select("+passwordHash");
	}
}

export const userRepository = new UserRepository();
