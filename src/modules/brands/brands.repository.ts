import { Injectable } from '@nestjs/common';
import { DataSource, ILike, Repository } from 'typeorm';
import { Brand } from './entities/brands.entities';
import { CreateBrandDto } from './dtos/brand.dto';
import { validate as isUuid } from 'uuid';

@Injectable()
export class BrandsRepository extends Repository<Brand> {
  constructor(private dataSource: DataSource) {
    super(Brand, dataSource.createEntityManager());
  }

  async createBrand(createBrandDto: CreateBrandDto): Promise<Brand> {
    const brand = this.create(createBrandDto);
    return await this.save(brand);
  }

  async findAllBrands(): Promise<Brand[]> {
    return await this.find();
  }

  async findBrandById(id: string): Promise<Brand | null> {
    return await this.findOne({ where: { id } });
  }

  async filterBrands(name: string, origin_country: string, is_popular: boolean): Promise<Brand[]> {
    const whereConditions: any = {};

    if (name) {
      whereConditions.name = ILike(`%${name}%`);
    }

    if (origin_country) {
      whereConditions.origin_country = ILike(`%${origin_country}%`);
    }

    if (is_popular !== undefined) {
      whereConditions.is_popular = is_popular;
    }

    return await this.find({ where: whereConditions });
  }

  async updateBrand(id: string, data: Partial<Brand>): Promise<Brand | null> {
    const brand = await this.preload({
      id: id,
      ...data,
    });

    if (!brand) return null;
    return await this.save(brand);
  }

  async removeBrand(id: string): Promise<void> {
    await this.softDelete(id);
  }
}
