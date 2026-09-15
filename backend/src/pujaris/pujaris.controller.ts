import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { PujarisService } from './pujaris.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { RoleEnum } from '../roles/enums/role.enum';
import { RolesGuard } from '../common/guards/roles.guard';

@Controller('pujaris')
export class PujarisController {
  constructor(private readonly pujarisService: PujarisService) {}

  @UseGuards(JwtAuthGuard)
  @Post('apply')
  async apply(
    @CurrentUser('id') userId: string,
    @Body()
    body: {
      fullName: string;
      phone: string;
      email?: string;
      experienceYears: number;
      templeAffiliation?: string;
      vedicQualifications?: string;
      languages: string[];
      servicesOffered: string[];
      bankAccountNumber?: string;
      bankIfsc?: string;
    },
  ) {
    return this.pujarisService.apply(userId, body);
  }

  @UseGuards(JwtAuthGuard)
  @Get('dashboard')
  async getDashboard(@CurrentUser('id') userId: string) {
    return this.pujarisService.getDashboard(userId);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  @Get('admin/pending')
  async getPendingApplications() {
    return this.pujarisService.getPendingApplications();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  @Post('admin/:id/verify')
  async verifyApplication(
    @Param('id') id: string,
    @Body('approve') approve: boolean,
  ) {
    return this.pujarisService.verifyApplication(id, approve);
  }
}
