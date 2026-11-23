import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  UseGuards,
} from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';

@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  async createBooking(
    @CurrentUser('id') userId: string,
    @Body() dto: CreateBookingDto,
  ) {
    return this.bookingsService.createBooking(userId, dto);
  }

  @Post(':id/confirm-payment')
  async confirmPayment(
    @Param('id') bookingId: string,
    @Body() body: { orderId: string; paymentId: string; signature?: string },
  ) {
    return this.bookingsService.confirmBookingPayment({
      bookingId,
      orderId: body.orderId,
      paymentId: body.paymentId,
      signature: body.signature,
    });
  }

  @Post(':id/dispatch-status')
  async updateDispatchStatus(
    @Param('id') bookingId: string,
    @Body() body: { status: any; pujariName?: string },
  ) {
    return this.bookingsService.updateDispatchStatus(
      bookingId,
      body.status,
      body.pujariName,
    );
  }

  @Get('my')
  async getMyBookings(@CurrentUser('id') userId: string) {
    return this.bookingsService.findMyBookings(userId);
  }

  @Get(':id')
  async getBookingById(@Param('id') id: string) {
    return this.bookingsService.findById(id);
  }
}
