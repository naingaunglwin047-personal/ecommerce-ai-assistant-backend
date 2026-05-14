import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, UseFilters, Query, UseGuards } from '@nestjs/common';
import { BrandsService } from './brands.service';
import { CreateBrandDto, FilterBrandDto } from './dtos/brand.dto';
import { JwtAuthGuard } from '../auth/jwt.guard';

@Controller('brands')
export class BrandsController {
  constructor(private readonly brandsService: BrandsService) {}

  @Post('create_brand')
  @UseGuards(JwtAuthGuard)
  async createBrand(@Body() createBrandDto: CreateBrandDto) {
    return await this.brandsService.createBrand(createBrandDto);
  }

  @Get()
  async findAllBrands() {
    return await this.brandsService.findAllBrands();
  }

  @Get('find_by_brand_id/:id')
  async findBrandById(@Param('id') id: string) {
    return await this.brandsService.findBrandById(id);
  }

  @Get('filter_brand')
  async filterBrands(@Query() filterDto: FilterBrandDto) {
    return await this.brandsService.filterBrands(filterDto);
  }

  @Patch('update_brand/:id')
  async updateBrand(
    @Param('id') id: string,
    @Body() updateBrandDto: Partial<CreateBrandDto>,
  ) {
    return await this.brandsService.updateBrandById(id, updateBrandDto);
  }

  @Delete('remove_brand/:id')
  async removeBrand(@Param('id') id: string) {
    return await this.brandsService.removeBrand(id);
  }
}
