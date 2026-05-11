import { HttpException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreatePerfumeDto, FilterPerfumeDto } from './dto/perfume-dto.dto';
import { IApiResponse } from 'src/interfaces/api-response.interface';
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
    const result = await this.perfumeRepository.createPerfume({
      ...dto,
    });

    if (!result) {
      throw new HttpException('failed to create perfume', 500);
    }

    const responseData: PerfumeResponse = {
      ...result,
      brand_id: result.brand.id,
    };

    return {
      success: true,
      statusCode: 201,
      message: 'Perfume created successfully',
      data: responseData,
      timestamp: new Date().toISOString(),
    };
  }

  async findAllPerfume(): Promise<IApiResponse<PerfumeResponse[]>> {
    const perfumes = await this.perfumeRepository.findAllPerfumes();

    const result: PerfumeResponse[] = perfumes.map((perfume) => ({
      ...perfume,
      brand_id: perfume?.brand?.id,
    }));

    return {
      success: true,
      statusCode: 200,
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  async findPerfumeById(id: string): Promise<IApiResponse<PerfumeResponse>> {
    console.log("id.......", id)
    const perfume = await this.perfumeRepository.findPerfumeById(id);

    if(!perfume) {
      throw new HttpException("perfume not found", 404)
    }

    const responseData: PerfumeResponse = {
      ...perfume,
      brand_id: perfume.brand.id,
    };

    return {
      success: true,
      statusCode: 200,
      data: responseData,
      timestamp: new Date().toISOString(),
    };
  }

  async filterPerfume(filterDto: FilterPerfumeDto): Promise<IApiResponse<PerfumeResponse[]>>{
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


  findOne(id: number) {
    return `This action returns a #${id} perfume`;
  }

  // update(id: number, updatePerfumeDto: UpdatePerfumeDto) {
  //   return `This action updates a #${id} perfume`;
  // }

  remove(id: number) {
    return `This action removes a #${id} perfume`;
  }
}
