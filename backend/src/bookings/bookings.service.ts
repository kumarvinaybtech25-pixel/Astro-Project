import {
  Injectable,
  NotFoundException,
  BadRequestException,
  ConflictException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Booking } from './entities/booking.entity';
import { BookingAddress } from './entities/booking-address.entity';
import { BookingStatus } from './enums/booking-status.enum';
import { PoojasService } from '../poojas/poojas.service';
import { PaymentsService } from '../payments/payments.service';
import { CreateBookingDto } from './dto/create-booking.dto';

@Injectable()
export class BookingsService {
  private readonly logger = new Logger(BookingsService.name);

  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
    @InjectRepository(BookingAddress)
    private readonly addressRepository: Repository<BookingAddress>,
    private readonly poojasService: PoojasService,
    private readonly paymentsService: PaymentsService,
  ) {}

  async createBooking(userId: string, dto: CreateBookingDto) {
    // 1. Fetch Pooja from database to obtain TRUE server-side price
    const pooja = await this.poojasService.findById(dto.poojaId);
    if (!pooja) {
      throw new NotFoundException('Selected Pooja service does not exist');
    }

    // 2. Prevent Double Booking: Check if same pujari already booked at this date and time
    if (dto.pujariId) {
      const existingConflict = await this.bookingRepository.findOne({
        where: {
          pujariId: dto.pujariId,
          bookingDate: dto.bookingDate,
          bookingTime: dto.bookingTime,
          status: BookingStatus.Confirmed,
        },
      });

      if (existingConflict) {
        throw new ConflictException(
          'The selected Pujari is no longer available at this date and time slot. Please choose another slot.',
        );
      }
    }

    // 3. Create booking with PendingPayment status
    const booking = this.bookingRepository.create({
      userId,
      poojaId: pooja.id,
      pujariId: dto.pujariId || null,
      pujariName: dto.pujariName || 'Assigned by AstroSeva',
      bookingDate: dto.bookingDate,
      bookingTime: dto.bookingTime,
      amount: pooja.price, // Server-calculated price
      status: BookingStatus.PendingPayment,
    });

    const savedBooking = await this.bookingRepository.save(booking);

    // 4. Save Address
    const address = this.addressRepository.create({
      bookingId: savedBooking.id,
      fullName: dto.fullName,
      phone: dto.phone,
      alternatePhone: dto.alternatePhone || null,
      addressLine: dto.addressLine,
      city: dto.city,
      state: dto.state,
      pincode: dto.pincode,
      specialInstructions: dto.specialInstructions || null,
    });
    await this.addressRepository.save(address);

    // 5. Initiate Payment Order
    const paymentOrder = await this.paymentsService.createOrder({
      userId,
      amount: pooja.price,
      bookingId: savedBooking.id,
    });

    return {
      booking: savedBooking,
      paymentOrder,
    };
  }

  async confirmBookingPayment(params: {
    bookingId: string;
    orderId: string;
    paymentId: string;
    signature?: string;
  }) {
    const booking = await this.bookingRepository.findOne({
      where: { id: params.bookingId },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    // Verify payment transaction
    await this.paymentsService.verifyPayment({
      orderId: params.orderId,
      paymentId: params.paymentId,
      signature: params.signature,
    });

    // Update booking status
    booking.status = BookingStatus.Confirmed;
    await this.bookingRepository.save(booking);

    this.logger.log(`Booking ${booking.id} confirmed after verified payment`);
    return {
      success: true,
      message: 'Booking confirmed successfully',
      booking: await this.findById(booking.id),
    };
  }

  async updateDispatchStatus(
    bookingId: string,
    status: BookingStatus,
    pujariName?: string,
  ) {
    const booking = await this.bookingRepository.findOne({
      where: { id: bookingId },
    });
    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    booking.status = status;
    if (pujariName) {
      booking.pujariName = pujariName;
    }
    await this.bookingRepository.save(booking);

    this.logger.log(`Booking ${bookingId} dispatch status transitioned to ${status}`);
    return {
      success: true,
      booking: await this.findById(bookingId),
    };
  }

  async findMyBookings(userId: string): Promise<Booking[]> {
    return this.bookingRepository.find({
      where: { userId },
      relations: { pooja: true, address: true },
      order: { createdAt: 'DESC' },
    });
  }

  async findById(id: string): Promise<Booking> {
    const booking = await this.bookingRepository.findOne({
      where: { id },
      relations: { pooja: true, address: true },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    return booking;
  }
}
