import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUUID,
} from 'class-validator';
import { Perfume } from '../entities/perfume.entity';
import { Concentration } from 'src/enum/perfume-concentration.interface';
import { Gender } from 'src/enum/gender.interface';
import { Transform } from 'class-transformer';

export class CreatePerfumeDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsUUID()
  @IsNotEmpty()
  brand_id!: string;

  @IsNumber()
  @IsNotEmpty()
  base_price!: number;

  @IsBoolean()
  is_active!: boolean;

  @IsEnum(Concentration)
  @IsNotEmpty()
  concentration!: Concentration;

  @IsEnum(Gender)
  @IsNotEmpty()
  gender!: Gender;
}

export class FilterPerfumeDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsEnum(Gender)
  gender?: string;

  @IsOptional()
  @IsNumber()
  min_price?: number;

  @IsOptional()
  @IsNumber()
  max_price?: number;

  @IsOptional()
  @IsString()
  brand_name?: string;

  @IsOptional()
  @IsString()
  brand_origin?: string;

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  brand_popular?: boolean;
}