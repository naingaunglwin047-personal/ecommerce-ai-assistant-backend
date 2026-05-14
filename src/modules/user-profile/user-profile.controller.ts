import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { UserProfileService } from './user-profile.service';
import { CreateUserProfileDto, UpdateUserProfileDto } from './dto/user-profile-dto.dto';

@Controller('user_profile')
export class UserProfileController {
  constructor(private readonly userProfileService: UserProfileService) { }

  @Post('create_user_profile')
  async createUserProfile(@Body() createUserProfileDto: CreateUserProfileDto) {
    return await this.userProfileService.createUserProfile(createUserProfileDto);
  }

  @Patch('update_user_profile/:user_id')
  async updateUserProfile(@Param('user_id') id: string, @Body() updateBrandDto: UpdateUserProfileDto) {
    return await this.userProfileService.updateUserProfile(id, updateBrandDto);
  }

  @Get('get_user_profile_by_user_id/:user_id')
  async getUserProfileByUserId(@Param('user_id') id: string){
    return await this.userProfileService.getUserProfileByUserId(id);
  }
}
