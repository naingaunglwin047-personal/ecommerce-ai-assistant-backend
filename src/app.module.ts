import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { dataSourceOptions } from './data-source';
import { BrandsModule } from './modules/brands/brands.module';
import { PerfumesModule } from './modules/perfumes/perfumes.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        ...dataSourceOptions,
      }),
    }),
    BrandsModule,
    PerfumesModule
  ],
})
export class AppModule {}
