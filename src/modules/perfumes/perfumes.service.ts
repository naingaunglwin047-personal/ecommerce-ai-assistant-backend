import { HttpException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreatePerfumeDto, FilterPerfumeDto } from './dto/perfume-dto.dto';
import { PaginationParamsDto } from 'src/dto/pagination-dto.dto';
import { IApiResponse, IPaginatedResponse } from 'src/interfaces/api-response.interface';
import { PerfumeResponse } from 'src/interfaces/perfume.interface';
import { PerfumeRepository } from './perfume.repository';
import { BrandsService } from '../brands/brands.service';

@Injectable()
export class PerfumesService {
  constructor(
    private readonly perfumeRepository: PerfumeRepository,
    private readonly brandService: BrandsService,
  ) { }

  async createPerfume(
    dto: CreatePerfumeDto,
  ): Promise<IApiResponse<PerfumeResponse>> {
    const brand = await this.brandService.findBrandById(dto.brand_id);
    if (!brand) {
      throw new HttpException('brand not found', 404);
    }

    const result = await this.perfumeRepository.createPerfume(dto);

    if (!result) {
      throw new HttpException('failed to create perfume', 500);
    }

    return {
      success: true,
      statusCode: 201,
      message: 'perfume created successfully',
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  async findAllPerfume(params: PaginationParamsDto): Promise<IPaginatedResponse<PerfumeResponse[]>> {
    const { offset = 0, limit = 10 } = params;
    const [perfumes, total] = await this.perfumeRepository.findAllPerfumes(params);

    return {
      success: true,
      statusCode: 200,
      data: perfumes,
      pagination: {
        total,
        offset: offset,
        limit: limit,
      },
      timestamp: new Date().toISOString(),
    };
  }

  async findPerfumeById(id: string): Promise<IApiResponse<PerfumeResponse>> {
    const perfume = await this.perfumeRepository.findPerfumeById(id);

    if (!perfume) {
      throw new HttpException("perfume not found", 404)
    }

    return {
      success: true,
      statusCode: 200,
      data: perfume,
      timestamp: new Date().toISOString(),
    };
  }

  async filterPerfume(filterDto: FilterPerfumeDto): Promise<IApiResponse<PerfumeResponse[]>> {
    const perfume = await this.perfumeRepository.filterPerfumes(filterDto);

    const result: PerfumeResponse[] = perfume.map((perfume) => ({
      ...perfume,
      brand_id: perfume.brand?.id,
    }));

    return {
      success: true,
      statusCode: 200,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  async deletePerfume(id: string): Promise<IApiResponse<null>> {
    const brand = await this.perfumeRepository.findPerfumeById(id);

    if (!brand) {
      throw new HttpException('brand not found', 404);
    }

    await this.perfumeRepository.deletePerfume(id);

    return {
      success: true,
      statusCode: 200,
      message: 'perfume deleted successfully',
      data: null,
      timestamp: new Date().toISOString(),
    };
  }
}
