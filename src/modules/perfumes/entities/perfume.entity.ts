import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  RelationId,
  UpdateDateColumn,
} from 'typeorm';
import { Brand } from 'src/modules/brands/entities/brands.entities';
import { Concentration } from 'src/enum/perfume-concentration.interface';
import { Gender } from 'src/enum/gender.interface';
import { Exclude } from 'class-transformer';

@Entity('perfumes')
export class Perfume {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => Brand, (brand) => brand.perfumes)
  @JoinColumn({ name: 'brand_id' })
  brand!: Brand;

  @Column({ name: 'brand_id', select: false })
  brand_id!: string;

  @Column({ type: 'varchar', length: 255, unique: true, nullable: false })
  name!: string;

  @Column({
    type: 'enum',
    enum: Concentration,
    default: Concentration.EDT,
  })
  concentration!: Concentration;

  @Column({
    type: 'enum',
    enum: Gender,
    default: Gender.Male,
  })
  gender!: Gender;

  @Column({ type: 'int', nullable: false })
  base_price!: number;

  @Column({ type: 'boolean', default: false })
  is_active!: boolean;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;

  @DeleteDateColumn()
  deleted_at!: Date;
}
