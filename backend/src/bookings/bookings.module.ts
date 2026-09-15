import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './entities/booking.entity';
import { BookingAddress } from './entities/booking-address.entity';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { PoojasModule } from '../poojas/poojas.module';
import { PaymentsModule } from '../payments/payments.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Booking, BookingAddress]),
    PoojasModule,
    PaymentsModule,
  ],
  providers: [BookingsService],
  controllers: [BookingsController],
  exports: [BookingsService, TypeOrmModule],
})
export class BookingsModule {}
