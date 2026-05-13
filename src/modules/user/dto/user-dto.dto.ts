import { OmitType, PartialType } from '@nestjs/mapped-types';
import { IsBoolean, IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { Role } from 'src/enum/role.interface';

export class CreateUserDto {
	@IsString()
	@IsNotEmpty()
	user_name!: string;

	@IsEmail()
	@IsNotEmpty()
	email!: string;

	@IsString()
	@IsNotEmpty()
	@MinLength(8, { message: 'Password must be at least 8 characters long' })
	@MaxLength(20, { message: 'Password cannot exceed 20 characters' })
	password_hash!: string;

	@IsEnum(Role)
	@IsNotEmpty()
	role!: Role;

	@IsBoolean()
	is_active!: boolean;

	@IsBoolean()
	is_verified!: boolean;
}

export class UpdateUserDto extends PartialType(
  OmitType(CreateUserDto, ['password_hash'] as const),
) {}

export class PasswordResetDto {
  @IsString()
  @IsNotEmpty()
	@MinLength(8, { message: 'Password must be at least 8 characters long' })
	@MaxLength(20, { message: 'Password cannot exceed 20 characters' })
  new_password!: string;

  @IsString()
  @IsNotEmpty()
	@MinLength(8, { message: 'Password must be at least 8 characters long' })
	@MaxLength(20, { message: 'Password cannot exceed 20 characters' })
  confirm_password!: string;
}
