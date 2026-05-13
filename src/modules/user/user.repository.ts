import { Injectable } from "@nestjs/common";
import { DataSource, Repository } from "typeorm";
import { Users } from "./entities/user.entity";
import { CreateUserDto } from "./dto/user-dto.dto";
import * as argon2 from 'argon2';
import { PaginationParamsDto } from "src/dto/pagination-dto.dto";

@Injectable()
export class UserRepository extends Repository<Users> {
  constructor(private dataSource: DataSource) {
    super(Users, dataSource.createEntityManager());
  }

  async createUser(data: CreateUserDto): Promise<Users> {
    const hashedPassword = await argon2.hash(data.password_hash);
    const user = this.create({
      ...data,
      password_hash: hashedPassword
    });

    const savedUser = await this.save(user);
    return savedUser;
  }

  async findUserById(id: string): Promise<Users | null> {
    return await this.findOne({ where: { id } });
  }

  async getUsers(params: PaginationParamsDto): Promise<[Users[], number]> {
    return await this.findAndCount({
      skip: params.offset,
      take: params.limit,
      order: { id: 'DESC' }
    });
  }

  async deleteUser(id: string): Promise<void> {
    await this.delete(id);
  }

  async updateUser(id: string, data: Partial<Users>): Promise<Users | null> {
    const user = await this.preload({
      id: id,
      ...data
    });

    if (!user) return null
    return await this.save(user);
  }

  async passwordReset(
    id: string,
    hashedPassword: string,
  ): Promise<Users | null> {

    const user = await this.findOne({
      where: { id },
    });

    if (!user) return null;

    user.password_hash = hashedPassword;

    return await this.save(user);
  }
}