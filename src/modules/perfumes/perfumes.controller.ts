import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseIntPipe } from '@nestjs/common';
import { PerfumesService } from './perfumes.service';
import { CreatePerfumeDto, FilterPerfumeDto } from './dto/perfume-dto.dto';
import { PaginationParamsDto } from 'src/dto/pagination-dto.dto';

@Controller('perfumes')
export class PerfumesController {
  constructor(private readonly perfumesService: PerfumesService) { }

  @Post('create_perfume')
  async createPerfume(@Body() createPerfumeDto: CreatePerfumeDto) {
    return await this.perfumesService.createPerfume(createPerfumeDto);
  }

  @Get()
  async findAll(
    @Query() params: PaginationParamsDto
  ) {
    return this.perfumesService.findAllPerfume(params);
  }

  @Get('find_by_perfume_id/:id')
  async findPerfumeById(@Param('id') id: string) {
    return await this.perfumesService.findPerfumeById(id);
  }

  @Get('filter_perfume')
  async filterPerfume(@Query() filterPerfumeDto: FilterPerfumeDto) {
    return await this.perfumesService.filterPerfume(filterPerfumeDto)
  }

  @Delete('delete_perfume/:id')
  async removeBrand(@Param('id') id: string) {
    return await this.perfumesService.deletePerfume(id);
  }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updatePerfumeDto: UpdatePerfumeDto) {
  //   return this.perfumesService.update(+id, updatePerfumeDto);
  // }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.perfumesService.remove(+id);
  // }
}
