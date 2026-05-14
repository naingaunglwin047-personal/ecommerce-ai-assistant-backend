import { PartialType } from "@nestjs/mapped-types";
import { IsDate, IsDateString, IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString, IsUUID } from "class-validator";
import { PreferredLongevity, PreferredSillage, SensitivityLevel, SkinType, UserGender } from "src/enum/user-profile.interface";

export class CreateUserProfileDto {
  @IsString()
  @IsUUID()
  @IsNotEmpty()
  user_id!: string;

  @IsOptional()
  @IsEnum(SkinType)
  skin_type?: SkinType;

  @IsOptional()
  @IsEnum(SensitivityLevel)
  sensitivity_level?: SensitivityLevel;

  @IsOptional()
  @IsEnum(PreferredLongevity)
  preferred_longevity?: PreferredLongevity;

  @IsOptional()
  @IsEnum(PreferredSillage)
  preferred_sillage?: PreferredSillage;

  @IsOptional()
  @IsEnum(UserGender)
  gender?: UserGender;

  @IsOptional()
  @IsDateString()
  birth_date?: string | undefined;
}

export class UpdateUserProfileDto extends PartialType(CreateUserProfileDto) {}