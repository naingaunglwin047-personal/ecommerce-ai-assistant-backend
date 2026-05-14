import { HttpException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserProfileDto, UpdateUserProfileDto } from './dto/user-profile-dto.dto';
import { IApiResponse } from 'src/interfaces/api-response.interface';
import { ResponseUserProfile } from 'src/interfaces/user-profile.interface';
import { UserService } from '../user/user.service';
import { UserProfileRepository } from './user-profile.repository';
import { CreateBrandDto } from '../brands/dtos/brand.dto';

@Injectable()
export class UserProfileService {

  constructor(private userProfileRepository: UserProfileRepository, private userService: UserService) { }

  async createUserProfile(
    dto: CreateUserProfileDto,
  ): Promise<IApiResponse<ResponseUserProfile>> {

    const userProfile = await this.userService.findUserById(dto.user_id);
    if (!userProfile) {
      throw new NotFoundException('user not found');
    }

    const result = await this.userProfileRepository.createUserProfile(dto);

    if (!result) {
      throw new HttpException('failed to create perfume', 500);
    }

    return {
      success: true,
      statusCode: 201,
      message: 'user profile created successfully',
      data: result,
      timestamp: new Date().toISOString(),
    };
  }

  async updateUserProfile(
    user_id: string,
    updateUserProfile: UpdateUserProfileDto,
  ): Promise<IApiResponse<ResponseUserProfile>> {

    const user = await this.userService.findUserById(user_id);

    if (!user) {
      throw new NotFoundException('user not found');
    }

    console.log(user.data.id, 'this is id....')

    const updatedUserProfile = await this.userProfileRepository.updateUserProfile(
      user.data.id,
      updateUserProfile,
    );

    if (!updatedUserProfile) {
      throw new NotFoundException('user profile not found');
    }

    return {
      success: true,
      statusCode: 200,
      message: 'user profile updated successfully',
      data: updatedUserProfile,
      timestamp: new Date().toISOString(),
    };
  }

  async getUserProfileByUserId(user_id: string): Promise<IApiResponse<ResponseUserProfile>> {
    const userProfile = await this.userProfileRepository.getUserProfileByUserId(user_id)
    if (!userProfile) {
      throw new NotFoundException('user profile not found')
    }

    return {
      success: true,
      statusCode: 200,
      message: 'user profile retrieved successfully',
      data: userProfile,
      timestamp: new Date().toISOString(),
    }
  }
}
