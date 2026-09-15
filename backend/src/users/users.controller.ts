import {
  Controller,
  Get,
  Put,
  Body,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { UpdateUserProfileDto } from './dto/update-user-profile.dto';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('me')
  async getProfile(@CurrentUser('id') userId: string) {
    const user = await this.usersService.findById(userId);
    if (!user) return null;
    return {
      id: user.id,
      email: user.email,
      phone: user.phone,
      roles: user.userRoles?.map((ur) => ur.role?.name) || [],
      profile: user.profile,
      createdAt: user.createdAt,
    };
  }

  @Put('me')
  async updateProfile(
    @CurrentUser('id') userId: string,
    @Body() updateDto: UpdateUserProfileDto,
  ) {
    const profile = await this.usersService.updateProfile(userId, updateDto);
    return {
      message: 'Profile updated successfully',
      data: profile,
    };
  }

  @Get('me/dashboard')
  async getDashboard(@CurrentUser('id') userId: string) {
    return this.usersService.getDashboardSummary(userId);
  }
}
