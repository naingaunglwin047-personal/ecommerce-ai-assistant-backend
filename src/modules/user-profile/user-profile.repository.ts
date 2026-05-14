import { Injectable, NotFoundException } from "@nestjs/common";
import { DataSource, Repository } from "typeorm";
import { UserProfile } from "./entities/user-profile.entity";
import { CreateUserProfileDto, UpdateUserProfileDto } from "./dto/user-profile-dto.dto";


@Injectable()
export class UserProfileRepository extends Repository<UserProfile> {
  constructor(private dataSource: DataSource) {
    super(UserProfile, dataSource.createEntityManager());
  }

  async createUserProfile(data: CreateUserProfileDto): Promise<UserProfile> {
    const userProfile = this.create(data);
    const savedUser = await this.save(userProfile);

    const result = await this.findOne({
      where: { id: savedUser.id } as any,
      relations: ['user'],
    });

    if (!result) throw new NotFoundException('user not found after creation');
    return result;
  }

  async updateUserProfile(id: string, data: UpdateUserProfileDto): Promise<UserProfile | null> {
    const userProfile = await this.findOne({
      where: { user_id: id },
      relations: ['user'],
    });

    const updated = this.merge(userProfile!, data);

    return await this.save(updated);
  }

  async getUserProfileByUserId(id: string): Promise<UserProfile | null> {
    return await this.findOne({
      where: { user_id: id },
      relations: ['user'],
    })
  }
}