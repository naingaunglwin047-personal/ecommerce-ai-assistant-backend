import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Role } from 'src/enum/role.interface';
import { Exclude } from 'class-transformer';
import { UserProfile } from 'src/modules/user-profile/entities/user-profile.entity';

@Entity('users')
export class Users {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @OneToOne(() => UserProfile, (profile) => profile.user)
  profile!: UserProfile;

  @Column({ name: 'user_name', unique: true })
  user_name!: string;

  @Column({ name: 'email', unique: true })
  email!: string;

  @Column({ name: 'password_hash' })
  @Exclude()
  password_hash!: string;

  @Column({ name: 'is_active', default: true })
  is_active!: boolean;

  @Column({ name: 'is_verified', default: false })
  is_verified!: boolean;

  @Column({
    type: 'enum',
    enum: Role,
    default: Role.Customer,
  })
  role!: Role;

  @Column({ name: 'refresh_token', nullable: true, type: 'text' })
  refresh_token!: string | null;

  @CreateDateColumn()
  created_at!: Date

  @UpdateDateColumn()
  updated_at!: Date

  @DeleteDateColumn()
  deleted_at!: Date

}

