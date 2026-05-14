import { IsNotEmpty, IsString, IsUUID } from "class-validator";

export class LoginDto {
	@IsString()
	@IsNotEmpty()
	email!: string;

	@IsNotEmpty()
	@IsString()
	password!: string;
}

export class LogoutDto {
	@IsUUID()
	@IsNotEmpty()
	user_id!: string;
}

export class RefreshTokenDto {
	@IsString()
	@IsNotEmpty()
	refresh_token!: string;
}

export class UserDto {

}