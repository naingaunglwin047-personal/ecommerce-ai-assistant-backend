import {
  Entity,
  PrimaryColumn,
  Column,
  OneToOne,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Users } from 'src/modules/user/entities/user.entity';
import { PreferredLongevity, PreferredSillage, SensitivityLevel, SkinType, UserGender } from 'src/enum/user-profile.interface';
import { Exclude } from 'class-transformer';

@Entity('user_profiles')
export class UserProfile {
   @PrimaryGeneratedColumn('uuid')
    id!: string;

  @OneToOne(() => Users, (user) => user.profile, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'user_id' })
  user!: Users;

  @Column({ name: 'user_id' })
  @Exclude()
  user_id!: string;

  @Column({ type: 'enum', enum: UserGender, nullable: true })
  gender!: UserGender;

  @Column({ type: 'date', nullable: true })
  birth_date?: Date | undefined;

  @Column({ type: 'enum', enum: SkinType, nullable: true })
  skin_type!: SkinType;

  @Column({ type: 'enum', enum: SensitivityLevel, nullable: true })
  sensitivity_level!: SensitivityLevel;

  @Column({ type: 'enum', enum: PreferredLongevity, nullable: true })
  preferred_longevity!: PreferredLongevity;

  @Column({ type: 'enum', enum: PreferredSillage, nullable: true })
  preferred_sillage!: PreferredSillage;

  @CreateDateColumn()
  created_at!: Date;

  @UpdateDateColumn()
  updated_at!: Date;
}