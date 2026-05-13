import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Role } from 'src/enum/role.interface';
import { Exclude } from 'class-transformer';

@Entity('users')
export class Users {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ name: 'user_name', unique: true })
  user_name!: string;

  @Column({ name: 'email', unique: true })
  email!: string;

  @Column({ name: 'password_hash'})
  @Exclude()
  password_hash!: string;

  @Column({name: 'is_active', default: true})
  is_active!: boolean;

  @Column({name: 'is_verified', default: false})
  is_verified!:boolean;

  @Column({
    type: 'enum',
    enum: Role,
    default: Role.Customer,
  })
  role!: Role;

  @CreateDateColumn()
  created_at!: Date

  @UpdateDateColumn()
  updated_at!: Date

  @DeleteDateColumn()
  deleted_at!: Date

}

