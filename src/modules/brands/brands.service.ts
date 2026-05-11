import { HttpException, Injectable } from '@nestjs/common';
import { CreateBrandDto, FilterBrandDto } from './dtos/brand.dto';
import { BrandsRepository } from './brands.repository';
import { BrandResponse } from 'src/interfaces/brand.interface';
import { IApiResponse } from 'src/interfaces/api-response.interface';
import { ILike } from 'typeorm';

@Injectable()
export class BrandsService {
  constructor(private readonly brandsRepository: BrandsRepository) {}

  async createBrand(
    createBrandDto: CreateBrandDto,
  ): Promise<IApiResponse<BrandResponse>> {
    const result = await this.brandsRepository.createBrand(createBrandDto);

    if (!result) {
      throw new HttpException('failed to create brand', 500);
    }

    return {
      success: true,
      statusCode: 201,
      message: 'brand created successfully',
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  async findAllBrands(): Promise<IApiResponse<BrandResponse[]>> {
    const brands = await this.brandsRepository.findAllBrands();

    return {
      success: true,
      statusCode: 200,
      data: brands.map((brand) => ({ ...brand })),
      timestamp: new Date().toISOString(),
    };
  }

  async findBrandById(id: string): Promise<IApiResponse<BrandResponse>> {
    const brand = await this.brandsRepository.findBrandById(id);

    if (!brand) {
      throw new HttpException('brand not found', 404);
    }

    return {
      success: true,
      statusCode: 200,
      data: brand,
      timestamp: new Date().toISOString(),
    };
  }

  async filterBrands(
    filterDto: FilterBrandDto,
  ): Promise<IApiResponse<BrandResponse[]>> {
    const { name, origin_country, is_popular } = filterDto;

    const brands = await this.brandsRepository.filterBrands(name, origin_country, is_popular);

    return {
      success: true,
      statusCode: 200,
      data: brands.map((brand) => ({ ...brand })),
      timestamp: new Date().toISOString(),
    };
  }

  async updateBrandById(
    id: string,
    updateBrandDto: Partial<CreateBrandDto>,
  ): Promise<IApiResponse<BrandResponse>> {
    const updatedBrand = await this.brandsRepository.updateBrand(
      id,
      updateBrandDto,
    );

    if (!updatedBrand) {
      throw new HttpException('brand not found', 404);
    }

    return {
      success: true,
      statusCode: 200,
      message: 'brand updated successfully',
      data: updatedBrand,
      timestamp: new Date().toISOString(),
    };
  }

  async removeBrand(id: string): Promise<IApiResponse<null>> {
    const brand = await this.brandsRepository.findBrandById(id);

    if (!brand) {
      throw new HttpException('brand not found', 404);
    }

    await this.brandsRepository.removeBrand(id);

    return {
      success: true,
      statusCode: 200,
      message: 'brand removed successfully',
      data: null,
      timestamp: new Date().toISOString(),
    };
  }
}
