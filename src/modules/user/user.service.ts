import { BadRequestException, HttpException, Injectable, InternalServerErrorException, NotFoundException } from '@nestjs/common';
import { CreateUserDto, PasswordResetDto, UpdateUserDto } from './dto/user-dto.dto';
import { IApiResponse, IPaginatedResponse } from 'src/interfaces/api-response.interface';
import { ResponseUser } from 'src/interfaces/user.interface';
import { UserRepository } from './user.repository';
import { PaginationParamsDto } from 'src/dto/pagination-dto.dto';
import * as argon2 from 'argon2';

@Injectable()
export class UserService {

  constructor(private readonly userRepository: UserRepository) { }

  async createUser(createUser: CreateUserDto): Promise<IApiResponse<ResponseUser>> {
    const user = await this.userRepository.createUser(createUser)

    if (!user) {
      throw new HttpException('failed to create user', 500);
    }

    return {
      success: true,
      statusCode: 201,
      message: 'user created successfully',
      data: user,
      timestamp: new Date().toISOString(),
    }
  }

  async findUserById(id: string): Promise<IApiResponse<ResponseUser>> {
    const user = await this.userRepository.findUserById(id)

    if (!user) {
      throw new NotFoundException('user not found');
    }

    return {
      success: true,
      statusCode: 201,
      message: 'user retrieved successfully',
      data: user,
      timestamp: new Date().toISOString(),
    }
  }

  async getUsers(params: PaginationParamsDto): Promise<IPaginatedResponse<ResponseUser[]>> {
    const { offset = 0, limit = 10 } = params;
    const [perfumes, total] = await this.userRepository.getUsers(params);

    return {
      success: true,
      statusCode: 200,
      data: perfumes,
      pagination: {
        total,
        offset: offset,
        limit: limit,
      },
      timestamp: new Date().toISOString(),
    };
  }

  async deleteUser(id: string): Promise<IApiResponse<null>> {
    const user = await this.userRepository.findUserById(id);

    if (!user) {
      throw new NotFoundException('user not found');
    }

    await this.userRepository.deleteUser(id);

    return {
      success: true,
      statusCode: 200,
      message: "user deleted successfully",
      data: null,
      timestamp: new Date().toISOString(),
    }
  }

  async updateUser(id: string, data: UpdateUserDto): Promise<IApiResponse<ResponseUser>> {
    const user = await this.userRepository.findUserById(id);
    if (!user) {
      throw new NotFoundException('user not found')
    }

    const updateUser = await this.userRepository.updateUser(id, data);

    if (!updateUser) {
      throw new HttpException('internal server error', 500);
    }

    return {
      success: true,
      statusCode: 200,
      message: 'user updated successfully',
      data: updateUser,
      timestamp: new Date().toISOString(),
    };
  }

  async resetPassword(id: string, dto: PasswordResetDto) {
    const user = await this.userRepository.findUserById(id);

    if (!user) {
      throw new NotFoundException('user not found');
    }

    if (dto.new_password !== dto.confirm_password) {
      throw new BadRequestException('passwords do not match');
    }

    const hashedPassword = await argon2.hash(dto.new_password);

    const updatedUser = await this.userRepository.passwordReset(
      id,
      hashedPassword,
    );

    if (!updatedUser) {
      throw new HttpException('failed to reset password', 500);
    }

    return {
      success: true,
      message: 'password reset successfully',
    };
  }
}
