import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto, PasswordResetDto, UpdateUserDto } from './dto/user-dto.dto';
import { PaginationParamsDto } from 'src/dto/pagination-dto.dto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) { }

  @Post('create_user')
  async createUser(@Body() createUserDto: CreateUserDto) {
    return await this.userService.createUser(createUserDto);
  }

  @Get('find_by_user_id/:id')
  async findPerfumeById(@Param('id') id: string) {
    return await this.userService.findUserById(id);
  }

  @Get()
  async getUsers(@Query() params: PaginationParamsDto) {
    return await this.userService.getUsers(params)
  }

  @Delete('delete_user/:id')
  async deleteUser(@Param('id') id: string) {
    return await this.userService.deleteUser(id);
  }

  @Patch('update_user/:id')
  async updateUser(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return await this.userService.updateUser(id, updateUserDto);
  }

  @Patch('password-reset/:id')
  resetPassword(
    @Param('id') id: string,
    @Body() dto: PasswordResetDto,
  ) {
    return this.userService.resetPassword(id, dto);
  }
}
