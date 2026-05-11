import { Module } from '@nestjs/common';
import { PerfumesService } from './perfumes.service';
import { PerfumesController } from './perfumes.controller';
import { PerfumeRepository } from './perfume.repository';
import { BrandsModule } from '../brands/brands.module';

@Module({
  imports: [BrandsModule],
  controllers: [PerfumesController],
  providers: [PerfumesService, PerfumeRepository],
})
export class PerfumesModule {}
