import { PartialType } from '@nestjs/mapped-types';
import { Transform } from 'class-transformer';
import { IsBoolean, IsEmail, IsNotEmpty, IsOptional, IsString, MinLength } from 'class-validator';

export class CreateBrandDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsNotEmpty()
  @IsString()
  origin_country!: string;
  
  @IsString()
  description!: string;

  @IsBoolean()
  is_popular!: boolean;
}

export class UpdateBrandDto extends PartialType(CreateBrandDto) {}


export class FilterBrandDto {
  @IsOptional()
  @IsString()
  name!: string;

  @IsOptional()
  @IsString()
  origin_country!: string;

  @IsOptional()
  @IsBoolean()
  @Transform(({ value }) => value === 'true' || value === true)
  is_popular!: boolean;
}