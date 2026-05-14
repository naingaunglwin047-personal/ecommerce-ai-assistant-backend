import { DataSource, DataSourceOptions } from 'typeorm';
import { Brand } from './modules/brands/entities/brands.entities';
import * as dotenv from 'dotenv';
import { Perfume } from './modules/perfumes/entities/perfume.entity';
import { Users } from './modules/user/entities/user.entity';
import { UserProfile } from './modules/user-profile/entities/user-profile.entity';

dotenv.config();

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [Brand, Perfume, Users, UserProfile], // For CLI, it's safer to use: [__dirname + '/**/*.entities{.ts,.js}']
  migrations: [__dirname + '/migrations/*{.ts,.js}'],
  synchronize: true, // Set to false in production and use migrations
};

const AppDataSource = new DataSource(dataSourceOptions);
export default AppDataSource;
