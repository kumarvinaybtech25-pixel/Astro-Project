import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { NumerologyService } from './numerology.service';
import { Public } from '../common/decorators/public.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('numerology')
export class NumerologyController {
  constructor(private readonly numerologyService: NumerologyService) {}

  @Public()
  @Post('calculate')
  calculateFree(@Body() body: { name: string; dateOfBirth: string }) {
    return this.numerologyService.calculateFree(body.name, body.dateOfBirth);
  }

  @Public()
  @Post('report')
  generateReport(
    @Body()
    body: {
      name: string;
      dateOfBirth: string;
      userId?: string;
      isPremium?: boolean;
    },
  ) {
    return this.numerologyService.generateAndSaveReport(
      body.userId || null,
      body.name,
      body.dateOfBirth,
      Boolean(body.isPremium),
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('history')
  getMyHistory(@CurrentUser('id') userId: string) {
    return this.numerologyService.getHistory(userId);
  }

  @Public()
  @Get('reports/:id')
  getReportById(@Param('id') id: string) {
    return this.numerologyService.getReportById(id);
  }

  @Public()
  @Get('horoscope/daily')
  getDailyHoroscope(@Query('sign') sign?: string) {
    return this.numerologyService.getDailyHoroscope(sign || 'Gemini');
  }

  @Public()
  @Get('horoscope/signs')
  getZodiacSigns() {
    return this.numerologyService.getZodiacSigns();
  }

  @Public()
  @Post('horoscope/compatibility')
  checkCompatibility(@Body() body: { sign1: string; sign2: string }) {
    return this.numerologyService.checkCompatibility(body.sign1, body.sign2);
  }
}
