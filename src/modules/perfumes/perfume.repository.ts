import { Injectable } from '@nestjs/common';
import { DataSource, DeepPartial, ILike, Repository } from 'typeorm';
import { Perfume } from './entities/perfume.entity';
import { validate as isUuid } from 'uuid';
import { CreatePerfumeDto, FilterPerfumeDto } from './dto/perfume-dto.dto';
import { Brand } from '../brands/entities/brands.entities';

@Injectable()
export class PerfumeRepository extends Repository<Perfume> {
  constructor(private dataSource: DataSource) {
    super(Perfume, dataSource.createEntityManager());
  }

  async createPerfume(data: DeepPartial<CreatePerfumeDto>): Promise<Perfume> {
    const perfume = this.create(data);
    return await this.save(perfume);
  }

  async findAllPerfumes(): Promise<Perfume[]> {
    return await this.find({
      relations: ['brand'],
    });
  }

  async findPerfumeById(id: string): Promise<Perfume | null> {
    return await this.findOne({ where: { id }, relations: ['brand'] });
  }

  async filterPerfumes(dto: FilterPerfumeDto): Promise<Perfume[]> {
    const query = this.createQueryBuilder('perfume').leftJoinAndSelect(
      'perfume.brand',
      'brand',
    );

    // Define how to handle each type of filter
    const filterMappings = {
      // Basic partial text search
      name: (val: string) =>
        query.andWhere('perfume.name ILIKE :name', { name: `%${val}%` }),
      gender: (val: string) =>
        query.andWhere('perfume.gender = :gender', { gender: val }),

      // Price ranges
      min_price: (val: number) =>
        query.andWhere('perfume.base_price >= :min', { min: val }),
      max_price: (val: number) =>
        query.andWhere('perfume.base_price <= :max', { max: val }),

      // Relational filters (Brand table)
      brand_name: (val: string) =>
        query.andWhere('brand.name ILIKE :bName', { bName: `%${val}%` }),
      brand_origin: (val: string) =>
        query.andWhere('brand.origin_country ILIKE :country', {
          country: `%${val}%`,
        }),
      brand_popular: (val: boolean) =>
        query.andWhere('brand.is_popular = :pop', { pop: val }),
    };

    // Loop through the DTO and apply filters if the value exists
    Object.keys(dto).forEach((key) => {
      const value = dto[key];
      if (
        value !== undefined &&
        value !== null &&
        value !== '' &&
        filterMappings[key]
      ) {
        filterMappings[key](value);
      }
    });

    return await query.getMany();
  }

  // async findAllBrands(): Promise<Brand[]> {
  //   return this.find();
  // }

  // async findBrandById(id: string): Promise<Brand | null> {
  //   return this.findOne({ where: { id } });
  // }

  // async filterBrands(name: string, origin_country: string, is_popular: boolean): Promise<Brand[]> {
  //   const whereConditions: any = {};

  //   if (name) {
  //     whereConditions.name = ILike(`%${name}%`);
  //   }

  //   if (origin_country) {
  //     whereConditions.origin_country = ILike(`%${origin_country}%`);
  //   }

  //   if (is_popular !== undefined) {
  //     whereConditions.is_popular = is_popular;
  //   }

  //   return this.find({ where: whereConditions });
  // }

  // async updateBrand(id: string, data: Partial<Brand>): Promise<Brand | null> {
  //   const brand = await this.preload({
  //     id: id,
  //     ...data,
  //   });

  //   if (!brand) return null;
  //   return this.save(brand);
  // }

  // async removeBrand(id: string): Promise<void> {
  //   await this.softDelete(id);
  // }
}
