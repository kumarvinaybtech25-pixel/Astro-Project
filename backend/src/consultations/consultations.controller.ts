import {
  Controller,
  Get,
  Post,
  Param,
  Query,
  Body,
  UseGuards,
} from '@nestjs/common';
import { ConsultationsService } from './consultations.service';
import { Public } from '../common/decorators/public.decorator';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('consultations')
export class ConsultationsController {
  constructor(private readonly consultationsService: ConsultationsService) {}

  @Public()
  @Get('experts')
  async getExperts(
    @Query('category') category?: string,
    @Query('language') language?: string,
    @Query('availableOnly') availableOnly?: boolean,
    @Query('search') search?: string,
  ) {
    return this.consultationsService.findAllExperts({
      category,
      language,
      availableOnly: Boolean(availableOnly),
      search,
    });
  }

  @Public()
  @Get('experts/:id')
  async getExpertById(@Param('id') id: string) {
    return this.consultationsService.findExpertById(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async bookConsultation(
    @CurrentUser('id') userId: string,
    @Body()
    body: {
      expertId: string;
      date: string;
      time: string;
      durationMinutes: number;
      topic?: string;
    },
  ) {
    return this.consultationsService.bookConsultation(userId, body);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/confirm-payment')
  async confirmPayment(
    @Param('id') consultationId: string,
    @Body() body: { orderId: string; paymentId: string; signature?: string },
  ) {
    return this.consultationsService.confirmConsultationPayment({
      consultationId,
      orderId: body.orderId,
      paymentId: body.paymentId,
      signature: body.signature,
    });
  }

  @UseGuards(JwtAuthGuard)
  @Get('my')
  async getMyConsultations(@CurrentUser('id') userId: string) {
    return this.consultationsService.findMyConsultations(userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id/room')
  async getRoomDetails(
    @Param('id') consultationId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.consultationsService.getRoomDetails(consultationId, userId);
  }
}
